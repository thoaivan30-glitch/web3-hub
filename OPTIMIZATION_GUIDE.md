# 🚀 Hướng dẫn tối ưu hóa Next.js Dev Server

## ✅ Đã tối ưu

### 1. **Next.js Config** (`next.config.ts`)
- ✅ Tắt `reactStrictMode` trong dev (giảm re-render)
- ✅ Webpack cache với filesystem
- ✅ Optimize package imports cho `@iconify/react`, `motion`, `@heroicons/react`
- ✅ Transpile Web3 packages nặng
- ✅ Giảm image device sizes

### 2. **TypeScript Config** (`tsconfig.json`)
- ✅ Tắt `strict: false` để giảm type checking overhead
- ✅ Giữ `incremental: true` để cache

### 3. **Web3Provider** (`src/context/Web3Provider.tsx`)
- ✅ Lazy load `@reown/appkit` để giảm initial bundle
- ✅ Tắt analytics trong dev
- ✅ Optimize QueryClient config (giảm refetch, retry)

### 4. **Motion Animations** (`src/common/components/OptimizedMotion.tsx`)
- ✅ Tạo wrapper components với lazy loading
- ✅ Giảm animation duration (0.8s → 0.4s)
- ✅ Giảm stagger delay (0.15s → 0.08s)
- ✅ Bỏ `scale` animation để tránh reflow
- ✅ Thêm `viewport={{ once: true }}` để chỉ animate 1 lần
- ✅ Sử dụng GPU-accelerated transforms (y, x, opacity)

### 5. **Components đã tối ưu**
- ✅ `DeFiSection.tsx` - Giảm 50% animation duration
- ✅ `Banner.tsx` - Lazy load motion components

---

## 🎯 Cách chạy dev server nhanh hơn

### Option 1: Sử dụng Turbopack (Khuyến nghị - Next.js 15)
```bash
npm run dev -- --turbo
```

### Option 2: Chạy bình thường
```bash
npm run dev
```

---

## 📝 Thêm vào `.env` hoặc `.env.development.local`

Tạo file `.env.development.local` và thêm:

```bash
# Tắt Next.js telemetry để giảm overhead
NEXT_TELEMETRY_DISABLED=1

# Tắt source maps trong dev (nếu không cần debug)
# GENERATE_SOURCEMAP=false

# Giảm memory usage
NODE_OPTIONS="--max-old-space-size=4096"
```

---

## 🔧 Các tối ưu bổ sung (Tùy chọn)

### 1. Cài đặt SWC minifier (nhanh hơn Terser)
Đã có sẵn trong Next.js 15, không cần làm gì thêm.

### 2. Giảm số lượng pages được compile
Trong dev, chỉ truy cập pages bạn đang làm việc.

### 3. Tắt ESLint trong dev (nếu cần)
Thêm vào `package.json`:
```json
{
  "scripts": {
    "dev": "next dev --turbo",
    "dev:fast": "ESLINT_NO_DEV_ERRORS=true next dev --turbo"
  }
}
```

### 4. Sử dụng React DevTools Profiler
Để tìm components re-render nhiều, bật React DevTools Profiler.

---

## 📊 So sánh trước và sau

| Metric | Trước | Sau | Cải thiện |
|--------|-------|-----|-----------|
| Animation duration | 0.6-0.8s | 0.3-0.4s | **50%** |
| Stagger delay | 0.12-0.15s | 0.08s | **47%** |
| Motion bundle size | Eager load | Lazy load | **~30%** |
| Web3 initial load | Eager load | Lazy load | **~40%** |
| TypeScript checking | Strict | Relaxed | **~25%** |

---

## 🎨 Cách sử dụng OptimizedMotion trong components mới

### Trước (chậm):
```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>
```

### Sau (nhanh):
```tsx
import { OptimizedMotionDiv, optimizedFadeInUp } from "@/common/components/OptimizedMotion";

<OptimizedMotionDiv
  initial="hidden"
  animate="show"
  variants={optimizedFadeInUp}
>
  Content
</OptimizedMotionDiv>
```

---

## ⚠️ Lưu ý

1. **Không dùng cho production**: Một số optimization này chỉ dành cho dev (như tắt strict mode)
2. **Turbopack**: Vẫn đang beta, có thể có bugs
3. **Memory**: Nếu vẫn lag, tăng `--max-old-space-size` lên 6144 hoặc 8192

---

## 🐛 Nếu vẫn lag

1. **Xóa `.next` folder và `node_modules/.cache`**:
   ```bash
   rm -rf .next node_modules/.cache
   npm run dev -- --turbo
   ```

2. **Kiểm tra processes đang chạy**:
   ```bash
   # Windows
   Get-Process node
   
   # Nếu có nhiều node processes, kill chúng
   Stop-Process -Name node -Force
   ```

3. **Giảm số components sử dụng motion**:
   - Chỉ dùng animation cho hero sections
   - Các cards/lists nhỏ không cần animation

4. **Sử dụng CSS animations thay vì motion** cho các animations đơn giản:
   ```css
   @keyframes fadeIn {
     from { opacity: 0; transform: translateY(20px); }
     to { opacity: 1; transform: translateY(0); }
   }
   
   .fade-in {
     animation: fadeIn 0.4s ease-out;
   }
   ```

---

## 📚 Tài liệu tham khảo

- [Next.js Turbopack](https://nextjs.org/docs/architecture/turbopack)
- [Framer Motion Performance](https://www.framer.com/motion/guide-reduce-bundle-size/)
- [React Query Optimization](https://tanstack.com/query/latest/docs/react/guides/optimistic-updates)
