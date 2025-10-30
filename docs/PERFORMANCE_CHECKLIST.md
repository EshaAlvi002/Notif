# Performance & SEO Testing Checklist

## Pre-Launch Checklist

### SEO Optimization
- [ ] All pages have unique, descriptive titles (50-60 characters)
- [ ] All pages have unique meta descriptions (150-160 characters)
- [ ] All images have descriptive alt text
- [ ] Canonical URLs are set correctly
- [ ] robots.txt is configured properly
- [ ] sitemap.xml is generated and submitted
- [ ] Structured data (JSON-LD) is implemented
- [ ] Open Graph tags are present
- [ ] Twitter Card tags are present
- [ ] No duplicate content issues
- [ ] URLs are SEO-friendly (lowercase, hyphens)
- [ ] Breadcrumb navigation is implemented

### Performance
- [ ] Images are compressed and optimized
- [ ] Lazy loading is implemented for images
- [ ] Next.js Image component is used
- [ ] CSS is minified
- [ ] JavaScript is minified
- [ ] Fonts are optimized (subset, preload)
- [ ] Cache headers are configured
- [ ] CDN is configured (Supabase CDN)
- [ ] HTTPS is enabled
- [ ] Compression (gzip/brotli) is enabled

### Accessibility
- [ ] Semantic HTML is used
- [ ] ARIA labels are present
- [ ] Keyboard navigation works
- [ ] Color contrast meets WCAG standards
- [ ] Screen reader testing completed
- [ ] Form labels are present
- [ ] Focus states are visible

### Mobile Optimization
- [ ] Responsive design works on all devices
- [ ] Touch targets are appropriately sized
- [ ] Mobile page speed is optimized
- [ ] No horizontal scrolling
- [ ] Text is readable without zooming

### Testing Tools

1. **Google PageSpeed Insights**: https://pagespeed.web.dev/
   - Target: 90+ score for both mobile and desktop

2. **GTmetrix**: https://gtmetrix.com/
   - Target: A grade

3. **Google Mobile-Friendly Test**: https://search.google.com/test/mobile-friendly

4. **Google Rich Results Test**: https://search.google.com/test/rich-results

5. **WAVE Accessibility**: https://wave.webaim.org/

6. **Lighthouse** (Chrome DevTools):
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 90+

## Performance Metrics to Monitor

### Core Web Vitals
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### Additional Metrics
- **TTFB (Time to First Byte)**: < 600ms
- **FCP (First Contentful Paint)**: < 1.8s
- **TTI (Time to Interactive)**: < 3.8s

## Monthly SEO Tasks
- [ ] Check Google Search Console for errors
- [ ] Review search performance analytics
- [ ] Update meta descriptions based on performance
- [ ] Check for broken links
- [ ] Review and update content
- [ ] Check mobile usability
- [ ] Review Core Web Vitals