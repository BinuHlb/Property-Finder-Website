# Design System Standardization Guide

This project now uses **shadcn/ui** as the default design system. All components should follow these standards:

## Core Principles

1. **Use shadcn/ui components directly** from `src/components/ui/`
2. **Use CSS variables** for theming (not hardcoded colors)
3. **Use ThemeContext** for dark mode (not `darkMode` props)
4. **Follow shadcn/ui patterns** for consistency

## Key Changes

### Theme Management
- ✅ Use `useTheme()` hook from `src/contexts/ThemeContext`
- ✅ Dark mode is controlled via `.dark` class on `<html>` element
- ✅ CSS variables handle all theming automatically

### Component Usage

#### Buttons
```tsx
import { Button } from '../components/ui/button';

<Button variant="default" size="lg">Click me</Button>
```

#### Cards
```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
</Card>
```

#### Inputs
```tsx
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" />
</div>
```

### CSS Variables (Design Tokens)

Use these CSS variables instead of hardcoded colors:

- `bg-background` / `text-foreground` - Main background/text
- `bg-card` / `text-card-foreground` - Card background/text
- `bg-muted` / `text-muted-foreground` - Muted/secondary
- `bg-primary` / `text-primary-foreground` - Primary actions
- `border-border` - Borders
- `text-foreground` - Main text color
- `text-muted-foreground` - Secondary text

### Migration Checklist

For each page/component:

- [ ] Remove `darkMode` state/props
- [ ] Import `useTheme()` from `ThemeContext`
- [ ] Replace wrapper components with shadcn/ui direct imports
- [ ] Replace hardcoded colors with CSS variables
- [ ] Remove conditional className logic for dark mode
- [ ] Use shadcn/ui Button, Card, Input, etc. directly

## Examples

### Before (Old Pattern)
```tsx
const [darkMode, setDarkMode] = useState(false);
<Card darkMode={darkMode} className={darkMode ? 'bg-slate-800' : 'bg-white'}>
  <p className={darkMode ? 'text-white' : 'text-gray-900'}>Text</p>
</Card>
```

### After (shadcn/ui Pattern)
```tsx
const { theme } = useTheme();
<Card>
  <p className="text-foreground">Text</p>
</Card>
```

## Files Updated

- ✅ `src/contexts/ThemeContext.tsx` - Theme provider
- ✅ `src/App.tsx` - Added ThemeProvider
- ✅ `src/pages/LoginPage.tsx` - Fully standardized
- ✅ `src/components/Header.tsx` - Fully standardized
- ✅ `src/components/Footer.tsx` - Fully standardized
- ✅ `src/features/common/DashboardLayout.tsx` - Fully standardized

## Files Pending Update

- ⏳ `src/pages/LandingPage.tsx`
- ⏳ `src/pages/ManagerDashboardPage.tsx`
- ⏳ `src/pages/TenantDashboardPage.tsx`
- ⏳ `src/pages/PropertyDetailPage.tsx`

