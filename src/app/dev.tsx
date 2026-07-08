import { useRef, useState, type ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { LoginScreen } from '@/components/common';
import { ScreenContainer } from '@/components/layout';
import {
  Button,
  Divider,
  Icon,
  PasswordInput,
  Surface,
  Text,
  TextInput,
  type ButtonSize,
  type ButtonVariant,
  type IconName,
} from '@/components/ui';
import { Spacing, colors } from '@/theme';

/**
 * Internal-only UI playground — not part of the DALILI app experience.
 * Renders every existing component, organized by library category, with a
 * sticky scroll-spy nav for quick jumps, plus a "Screens" section previewing
 * assembled app screens. Route: /dev (dev builds only, never linked to from
 * app UI). No business logic beyond the playground's own nav/scroll state.
 */

const NAV_SECTIONS = [
  'Foundation',
  'Buttons',
  'Forms',
  'Navigation',
  'Feedback',
  'Cards',
  'Layout',
  'Screens',
] as const;
type NavSection = (typeof NAV_SECTIONS)[number];

const SECTION_DESCRIPTIONS: Record<NavSection, string> = {
  Foundation: 'Base primitives — Text, Icon, Surface, Divider. Nothing else renders without these.',
  Buttons: 'Tappable actions — variants, sizes, and interaction states.',
  Forms: 'Inputs, selects, and other data-entry controls.',
  Navigation: 'Headers, tab bars, and in-app navigation chrome.',
  Feedback: 'Loading, empty, and confirmation states.',
  Cards: 'Content cards for mentors, hosts, students, and notifications.',
  Layout: 'Screen-level structure — ScreenContainer, section headers, lists.',
  Screens: 'Full assembled screens, previewed inline for a quick visual check.',
};

/** Approximate sticky-nav height: sections are considered "active" this many px before reaching the very top. */
const NAV_OFFSET = 64;

export default function DevScreen() {
  const [activeSection, setActiveSection] = useState<NavSection>(NAV_SECTIONS[0]);
  const scrollRef = useRef<ScrollView>(null);
  const sectionOffsets = useRef<Partial<Record<NavSection, number>>>({});

  function handleSectionLayout(section: NavSection) {
    return (event: LayoutChangeEvent) => {
      // Record only the first layout pass. On react-native-web, onLayout can
      // re-fire mid-scroll with a value that's relative to the viewport at
      // that moment rather than the scroll content's origin — overwriting
      // the correct offset with a stale, scroll-position-dependent one and
      // breaking "jump to section" for every section after the user's first
      // manual scroll. The initial (pre-scroll) measurement is always correct.
      if (sectionOffsets.current[section] === undefined) {
        sectionOffsets.current[section] = event.nativeEvent.layout.y;
      }
    };
  }

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const offsetY = event.nativeEvent.contentOffset.y;
    let current: NavSection = NAV_SECTIONS[0];
    for (const section of NAV_SECTIONS) {
      const sectionY = sectionOffsets.current[section];
      if (sectionY !== undefined && sectionY - NAV_OFFSET <= offsetY) {
        current = section;
      }
    }
    setActiveSection((prev) => (prev === current ? prev : current));
  }

  function scrollToSection(section: NavSection) {
    const y = sectionOffsets.current[section];
    if (y !== undefined) {
      scrollRef.current?.scrollTo({ y: Math.max(y - NAV_OFFSET, 0), animated: true });
    }
  }

  function scrollToTop() {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }

  return (
    <ScreenContainer>
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        stickyHeaderIndices={[1]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <PageHeader />

        <StickyNav activeSection={activeSection} onSelect={scrollToSection} />

        <View onLayout={handleSectionLayout('Foundation')} style={styles.section}>
          <SectionHeading title="Foundation" />
          <ExampleCard
            name="Text"
            description="Typography primitive bound to the DALILI type scale, with a theme-aware (light/dark) color."
            notes={`"body" and "smallBold" use the real Figma-bound Plus Jakarta Sans / Open Sans / Hanken Grotesk styles — those font families aren't loaded in the project yet, so they currently render in the system font.`}
          >
            <PreviewRow label="title">
              <Text variant="title">Title</Text>
            </PreviewRow>
            <PreviewRow label="subtitle">
              <Text variant="subtitle">Subtitle</Text>
            </PreviewRow>
            <PreviewRow label="body (default)">
              <Text variant="body">The quick brown fox jumps over the lazy dog.</Text>
            </PreviewRow>
            <PreviewRow label="small">
              <Text variant="small">Small text</Text>
            </PreviewRow>
            <PreviewRow label="smallBold">
              <Text variant="smallBold">Small bold text</Text>
            </PreviewRow>
            <PreviewRow label="caption">
              <Text variant="caption">Caption text</Text>
            </PreviewRow>
            <PreviewRow label="captionBold">
              <Text variant="captionBold">Caption bold text</Text>
            </PreviewRow>
            <PreviewRow label="link">
              <Text variant="link">Link style</Text>
            </PreviewRow>
            <PreviewRow label="linkPrimary">
              <Text variant="linkPrimary">Primary link (brand blue)</Text>
            </PreviewRow>
            <PreviewRow label="code">
              <Text variant="code">const dalili = true;</Text>
            </PreviewRow>
            <PreviewRow label="color override (textSecondary)">
              <Text variant="body" color="textSecondary">
                Body text in the secondary color
              </Text>
            </PreviewRow>
          </ExampleCard>

          <ExampleCard
            name="Icon"
            description="Cross-platform icon — Ionicons everywhere, optional native SF Symbol override on iOS."
            notes="Decorative by default (hidden from assistive technology); pass accessibilityLabel when an icon is the only indication of what a control does."
          >
            <PreviewRow label="gallery (default size/color)">
              <View style={styles.row}>
                {GALLERY_ICONS.map((name) => (
                  <Icon key={name} name={name} />
                ))}
              </View>
            </PreviewRow>
            <PreviewRow label="sizes (16 / 24 / 32 / 40)">
              <View style={styles.row}>
                {[16, 24, 32, 40].map((size) => (
                  <Icon key={size} name="heart" size={size} />
                ))}
              </View>
            </PreviewRow>
            <PreviewRow label="color: text / textSecondary / brand blue">
              <View style={styles.row}>
                <Icon name="heart" color="text" />
                <Icon name="heart" color="textSecondary" />
                <Icon name="heart" color={colors.bleuDalili} />
              </View>
            </PreviewRow>
            <PreviewRow label="accessibility: labeled vs. decorative">
              <View style={styles.row}>
                <Icon name="notifications" accessibilityLabel="Notifications" />
                <Text variant="small" color="textSecondary">
                  labeled (announced)
                </Text>
              </View>
              <View style={styles.row}>
                <Icon name="heart" />
                <Text variant="small" color="textSecondary">
                  unlabeled (hidden, decorative)
                </Text>
              </View>
            </PreviewRow>
          </ExampleCard>

          <ExampleCard
            name="Surface"
            description="Themed container: background, padding, radius, and exact Figma drop-shadow tokens."
            notes="radius stays a raw number for now — no bound Figma radius scale exists yet (radius.ts is still pending)."
          >
            <PreviewRow label="background: background / backgroundElement / backgroundSelected">
              <View style={styles.row}>
                <Surface background="background" padding="three" radius={12} style={styles.borderedBox}>
                  <Text variant="small">background</Text>
                </Surface>
                <Surface background="backgroundElement" padding="three" radius={12}>
                  <Text variant="small">backgroundElement</Text>
                </Surface>
                <Surface background="backgroundSelected" padding="three" radius={12}>
                  <Text variant="small">backgroundSelected</Text>
                </Surface>
              </View>
            </PreviewRow>
            <PreviewRow label="padding scale: one / three / six">
              <View style={styles.row}>
                <Surface background="background" padding="one" radius={8} style={styles.borderedBox}>
                  <Text variant="small">one</Text>
                </Surface>
                <Surface background="background" padding="three" radius={8} style={styles.borderedBox}>
                  <Text variant="small">three</Text>
                </Surface>
                <Surface background="background" padding="six" radius={8} style={styles.borderedBox}>
                  <Text variant="small">six</Text>
                </Surface>
              </View>
            </PreviewRow>
            <PreviewRow label="radius: 0 / 12 / 999 (pill)">
              <View style={styles.row}>
                <Surface background="background" padding="three" radius={0} style={styles.borderedBox}>
                  <Text variant="small">0</Text>
                </Surface>
                <Surface background="background" padding="three" radius={12} style={styles.borderedBox}>
                  <Text variant="small">12</Text>
                </Surface>
                <Surface background="background" padding="three" radius={999} style={styles.borderedBox}>
                  <Text variant="small">pill</Text>
                </Surface>
              </View>
            </PreviewRow>
            <PreviewRow label="shadow tokens (exact Figma effect styles)">
              <View style={styles.row}>
                <Surface background="background" padding="four" radius={12} shadow="shadowBoutonBleu">
                  <Text variant="small">shadowBoutonBleu</Text>
                </Surface>
                <Surface background="background" padding="four" radius={12} shadow="nom">
                  <Text variant="small">nom</Text>
                </Surface>
                <Surface background="background" padding="four" radius={12} shadow="shadow3Shadow">
                  <Text variant="small">shadow3Shadow</Text>
                </Surface>
              </View>
            </PreviewRow>
          </ExampleCard>

          <ExampleCard
            name="Divider"
            description="Hairline separator line. Purely decorative — always hidden from assistive technology."
            notes="No Figma-bound dark-mode divider color exists yet — dark mode reuses the existing backgroundSelected token as an interim choice."
          >
            <PreviewRow label="default (horizontal, hairline)">
              <Text variant="small">Above</Text>
              <Divider style={styles.dividerSpacing} />
              <Text variant="small">Below</Text>
            </PreviewRow>
            <PreviewRow label="custom thickness + color">
              <Divider thickness={4} color={colors.bleuDalili} style={styles.dividerSpacing} />
            </PreviewRow>
            <PreviewRow label="vertical">
              <View style={styles.verticalDividerRow}>
                <Text variant="small">Left</Text>
                <Divider orientation="vertical" />
                <Text variant="small">Right</Text>
              </View>
            </PreviewRow>
          </ExampleCard>
        </View>

        <View onLayout={handleSectionLayout('Buttons')} style={styles.section}>
          <SectionHeading title="Buttons" />
          <ExampleCard
            name="Button"
            description="5 variants × 3 sizes, with loading/disabled/pressed states and optional leading/trailing icons."
            notes="destructive's fill and the textOnColor foreground shared by primary/destructive aren't bound in Figma either — both are new placeholder tokens in theme.ts pending real design values."
          >
            <PreviewRow label="variants (primary / secondary / outline / ghost / destructive)">
              <View style={styles.row}>
                {BUTTON_VARIANTS.map((variant) => (
                  <Button key={variant} label={variant} variant={variant} />
                ))}
              </View>
            </PreviewRow>
            <PreviewRow label="sizes (small / medium / large)">
              <View style={styles.row}>
                {BUTTON_SIZES.map((size) => (
                  <Button key={size} label={size} size={size} />
                ))}
              </View>
            </PreviewRow>
            <PreviewRow label="states: default / disabled / loading">
              <View style={styles.row}>
                <Button label="Default" />
                <Button label="Disabled" disabled />
                <Button label="Loading" loading />
              </View>
              <Text variant="small" color="textSecondary">
                Pressed state is transient — press and hold any button above to see it dim.
              </Text>
            </PreviewRow>
            <PreviewRow label="states across every variant">
              {BUTTON_VARIANTS.map((variant) => (
                <View key={variant} style={styles.row}>
                  <Button label={variant} variant={variant} />
                  <Button label="Disabled" variant={variant} disabled />
                  <Button label="Loading" variant={variant} loading />
                </View>
              ))}
            </PreviewRow>
            <PreviewRow label="icons: left / right / both">
              <View style={styles.row}>
                <Button label="Back" variant="secondary" leftIcon="chevron-back" />
                <Button label="Next" variant="primary" rightIcon="chevron-forward" />
                <Button label="Share" variant="outline" leftIcon="share-outline" rightIcon="chevron-forward" />
              </View>
            </PreviewRow>
          </ExampleCard>
        </View>

        <View onLayout={handleSectionLayout('Forms')} style={styles.section}>
          <SectionHeading title="Forms" />
          <ExampleCard
            name="TextInput"
            description="Labeled text field with helper/error states, optional icons, and a forwarded ref for focus control."
            notes="Border color encodes state (default/filled/focused/error/disabled) using existing tokens only — no new colors were added for this component."
          >
            <PreviewRow label="default">
              <TextInput placeholder="Enter some text" />
            </PreviewRow>
            <PreviewRow label="with label">
              <TextInput label="Full name" placeholder="Jane Doe" />
            </PreviewRow>
            <PreviewRow label="with helper text">
              <TextInput label="Email" placeholder="you@example.com" helperText="We'll never share your email." />
            </PreviewRow>
            <PreviewRow label="error">
              <TextInput label="Email" placeholder="you@example.com" errorMessage="Enter a valid email address." />
            </PreviewRow>
            <PreviewRow label="disabled">
              <TextInput label="Referral code" placeholder="Optional" disabled />
            </PreviewRow>
            <PreviewRow label="left icon">
              <TextInput label="Email" placeholder="you@example.com" leftIcon="mail-outline" />
            </PreviewRow>
            <PreviewRow label="right icon + secureTextEntry">
              <TextInput label="Password" placeholder="········" secureTextEntry rightIcon="eye-outline" />
            </PreviewRow>
            <PreviewRow label="multiline">
              <TextInput label="Bio" placeholder="Tell us about yourself" multiline />
            </PreviewRow>
            <PreviewRow label="long placeholder">
              <TextInput placeholder="This is an intentionally long placeholder to check text wrapping and truncation behavior" />
            </PreviewRow>
            <PreviewRow label="filled (defaultValue) + required">
              <TextInput label="City" defaultValue="Paris" required />
            </PreviewRow>
          </ExampleCard>

          <ExampleCard
            name="PasswordInput"
            description="Built on top of TextInput — adds only the show/hide toggle and cursor-preservation behavior; label, helper/error, and disabled states are TextInput's own logic, unchanged."
            notes={`secureTextEntry is on by default. The toggle is a real accessible button (via TextInput's new onRightIconPress), not a decorative icon — press it below to see the password reveal without losing cursor position or dismissing the keyboard.`}
          >
            <PreviewRow label="default">
              <PasswordInput label="Password" placeholder="Enter your password" />
            </PreviewRow>
            <PreviewRow label="error">
              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                errorMessage="Password must be at least 8 characters."
              />
            </PreviewRow>
            <PreviewRow label="disabled">
              <PasswordInput label="Password" placeholder="Enter your password" disabled />
            </PreviewRow>
            <PreviewRow label="filled (defaultValue)">
              <PasswordInput label="Password" defaultValue="hunter2" />
            </PreviewRow>
            <PreviewRow label="required">
              <PasswordInput label="Password" placeholder="Enter your password" required />
            </PreviewRow>
            <PreviewRow label="helper text">
              <PasswordInput
                label="Password"
                placeholder="Enter your password"
                helperText="Must be at least 8 characters, with one number."
              />
            </PreviewRow>
            <PreviewRow label="toggle visibility">
              <PasswordInput label="Password" defaultValue="hunter2" />
              <Text variant="small" color="textSecondary">
                Tap the eye icon to reveal/hide the password — cursor position is preserved and the keyboard stays open.
              </Text>
            </PreviewRow>
          </ExampleCard>
        </View>

        <View onLayout={handleSectionLayout('Navigation')} style={styles.section}>
          <SectionHeading title="Navigation" />
          <ComingSoon />
        </View>

        <View onLayout={handleSectionLayout('Feedback')} style={styles.section}>
          <SectionHeading title="Feedback" />
          <ComingSoon />
        </View>

        <View onLayout={handleSectionLayout('Cards')} style={styles.section}>
          <SectionHeading title="Cards" />
          <ComingSoon />
        </View>

        <View onLayout={handleSectionLayout('Layout')} style={styles.section}>
          <SectionHeading title="Layout" />
          <ExampleCard
            name="ScreenContainer"
            description="Root screen wrapper: themed background, safe-area insets, and an adaptive status bar."
            notes="Intentionally doesn't manage scrolling — wrap children in your own ScrollView/FlatList at the call site as needed."
          >
            <PreviewRow label="this entire page">
              <Text variant="small" color="textSecondary">
                You&apos;re looking at it — this whole screen is one ScreenContainer (background=&quot;background&quot;, default
                edges).
              </Text>
            </PreviewRow>
            <PreviewRow label="nested instance (edges=[], contained for the demo)">
              <View style={styles.nestedFrame}>
                <ScreenContainer background="backgroundSelected" edges={[]}>
                  <View style={styles.nestedContent}>
                    <Text variant="small">Nested ScreenContainer</Text>
                  </View>
                </ScreenContainer>
              </View>
            </PreviewRow>
          </ExampleCard>
        </View>

        <View onLayout={handleSectionLayout('Screens')} style={styles.section}>
          <SectionHeading title="Screens" />
          <ExampleCard
            name="LoginScreen"
            description="UI only — every button renders with no onPress; no auth, no navigation, no API calls."
            notes="Rendered inline in a fixed-height frame for preview. Its internal ScreenContainer computes safe-area insets from the real device, not from this frame, so spacing here won't exactly match a full-screen view — open /login directly for the true rendering."
          >
            <PreviewRow label="full screen (scrollable within the frame below)">
              <View style={styles.screenPreviewFrame}>
                <LoginScreen />
              </View>
            </PreviewRow>
          </ExampleCard>
        </View>
      </ScrollView>

      <ScrollTopButton onPress={scrollToTop} />
    </ScreenContainer>
  );
}

// ---------------------------------------------------------------------------
// Local playground scaffolding — dev-only layout helpers, not library components.
// ---------------------------------------------------------------------------

function PageHeader() {
  return (
    <View style={styles.header}>
      <Text variant="title">DALILI UI Library</Text>
      <Text variant="body" color="textSecondary">
        Internal Component Playground
      </Text>
    </View>
  );
}

function StickyNav({
  activeSection,
  onSelect,
}: {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
}) {
  return (
    <Surface background="background" style={styles.stickyNav}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.stickyNavContent}
      >
        {NAV_SECTIONS.map((section) => {
          const isActive = section === activeSection;
          return (
            <Pressable
              key={section}
              onPress={() => onSelect(section)}
              accessibilityRole="button"
              accessibilityLabel={`Jump to ${section}`}
              accessibilityState={{ selected: isActive }}
            >
              {({ pressed }) => (
                <Surface
                  background={isActive ? 'backgroundSelected' : undefined}
                  padding="two"
                  radius={999}
                  style={{ opacity: pressed ? 0.7 : 1 }}
                >
                  <Text variant="captionBold" color={isActive ? 'text' : 'textSecondary'}>
                    {section}
                  </Text>
                </Surface>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
      <Divider />
    </Surface>
  );
}

function SectionHeading({ title }: { title: NavSection }) {
  return (
    <View style={styles.sectionHeading}>
      <Text variant="subtitle">{title}</Text>
      <Text variant="small" color="textSecondary">
        {SECTION_DESCRIPTIONS[title]}
      </Text>
      <Divider style={styles.dividerSpacing} />
    </View>
  );
}

function ComingSoon() {
  return (
    <Surface background="backgroundElement" radius={16} padding="four">
      <Text variant="small" color="textSecondary">
        No components yet — this section will populate in a future phase.
      </Text>
    </Surface>
  );
}

interface ExampleCardProps {
  /** Component name, e.g. "Button". */
  name: string;
  /** One-line summary of what the component does. */
  description: string;
  /** Optional caveats or implementation notes worth surfacing. */
  notes?: string;
  children: ReactNode;
}

/**
 * Shared showcase card: name + description + live preview + optional notes.
 * Local to the playground — not part of the component library.
 */
function ExampleCard({ name, description, notes, children }: ExampleCardProps) {
  return (
    <Surface background="backgroundElement" radius={16} padding="four" style={styles.exampleCard}>
      <Text variant="smallBold">{name}</Text>
      <Text variant="small" color="textSecondary">
        {description}
      </Text>
      <View style={styles.exampleCardPreview}>{children}</View>
      {notes ? (
        <>
          <Divider style={styles.dividerSpacing} />
          <Text variant="caption" color="textSecondary">
            {notes}
          </Text>
        </>
      ) : null}
    </Surface>
  );
}

function PreviewRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.previewRow}>
      <Text variant="captionBold" color="textSecondary" style={styles.previewRowLabel}>
        {label}
      </Text>
      {children}
    </View>
  );
}

function ScrollTopButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Scroll to top"
      style={styles.fabWrapper}
    >
      {({ pressed }) => (
        <Surface
          background="background"
          radius={28}
          shadow="shadow3Shadow"
          style={[styles.fab, { opacity: pressed ? 0.7 : 1 }]}
        >
          <Icon name="arrow-up" color="text" size={24} />
        </Surface>
      )}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const BUTTON_VARIANTS: readonly ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'destructive'];
const BUTTON_SIZES: readonly ButtonSize[] = ['small', 'medium', 'large'];

const GALLERY_ICONS: readonly IconName[] = [
  'home',
  'heart',
  'search',
  'settings',
  'calendar',
  'notifications',
  'person-circle',
  'chevron-forward',
];

const styles = StyleSheet.create({
  content: {
    paddingBottom: Spacing.six * 2,
  },
  header: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.one,
  },
  stickyNav: {
    zIndex: 1,
  },
  stickyNavContent: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    gap: Spacing.two,
  },
  section: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    gap: Spacing.three,
  },
  sectionHeading: {
    gap: Spacing.half,
  },
  exampleCard: {
    gap: Spacing.three,
  },
  exampleCardPreview: {
    gap: Spacing.three,
  },
  previewRow: {
    gap: Spacing.two,
  },
  previewRowLabel: {
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  borderedBox: {
    borderWidth: 1,
    borderColor: colors.bordureRegtangleBarreEnGris,
  },
  dividerSpacing: {
    marginVertical: Spacing.two,
  },
  verticalDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    gap: Spacing.three,
  },
  nestedFrame: {
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.bordureRegtangleBarreEnGris,
  },
  nestedContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenPreviewFrame: {
    height: 640,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.bordureRegtangleBarreEnGris,
  },
  fabWrapper: {
    position: 'absolute',
    bottom: Spacing.four,
    right: Spacing.four,
  },
  fab: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
