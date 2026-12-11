# تکلیف شماره ۱ — درس شبکه عصبی: طبقه‌بندی Iris با الگوریتم KNN

حل کامل تکلیف به همراه گزارش PDF فارسی، سورس MATLAB و شکل‌ها.

## 📄 دانلود گزارش

| منبع | لینک |
|------|------|
| ☁️ **Google Drive** | **[⬇ دانلود مستقیم PDF](https://drive.google.com/uc?export=download&id=1Xd38eNB6UKRVAfDvU_yw6SMfyZscUofN)** |
| 👁 Google Drive (مشاهده) | [باز کردن در مرورگر](https://drive.google.com/file/d/1Xd38eNB6UKRVAfDvU_yw6SMfyZscUofN/view) |
| 🐙 GitHub | [دانلود از شاخهٔ main](https://github.com/yousefghorbanian98-create/MP/raw/main/assignment1/KNN_Iris_Assignment1_Report.pdf) |

> فایل در Google Drive با دسترسی «هر کسی که لینک را دارد» (فقط خواندن) به اشتراک گذاشته شده است.

## مسئله

دیتاست Iris (۱۵۰ نمونه، ۴ مشخصه) — شناسایی دو گل setosa و versicolor.
تست: ۳۰ نمونه (۱۵ + ۱۵)، آموزش: ۷۰ نمونه. اجرای KNN با K = 1, 3, 5, 7 و گزارش دقت هر K.

## نتیجه

| K | پیش‌بینی درست | دقت |
|---|---------------|-----|
| 1 | 30 / 30 | **100%** |
| 3 | 30 / 30 | **100%** |
| 5 | 30 / 30 | **100%** |
| 7 | 30 / 30 | **100%** |

جدایی کامل دو گونه باعث می‌شود همهٔ Kها به دقت کامل برسند (با ۱۰ بذر مختلف هم تأیید شد).

## فایل‌ها

| فایل | توضیح |
|------|--------|
| `KNN_Iris_Assignment1_Report.pdf` | گزارش کامل ۹ صفحه‌ای فارسی |
| `knn_iris_assignment.m` | اسکریپت اصلی MATLAB با کامنت خط‌به‌خط |
| `knnPredict.m` | تابع پیش‌بینی KNN (فاصله + رأی اکثریت) |
| `euclideanDistance.m` | تابع فاصلهٔ اقلیدسی |
| `computeAccuracy.m` | تابع محاسبهٔ دقت |
| `iris.csv` | دیتاست Iris (۱۵۰ نمونه، ۴ مشخصه) |
| `REPORT.md` | نسخهٔ Markdown گزارش |
| `fig_*.png` | شکل‌های گزارش |
| `compute_ground_truth.py` | راستی‌آزمایی مستقل با Python/NumPy |
| `supplementary.py` | آزمایش تکمیلی جفت دشوار و ۱۰ بذر |
| `build_pdf_report.py` | اسکریپت بازتولید PDF |

## اجرا در MATLAB

پوشه را در MATLAB باز کنید و اجرا کنید:

```matlab
knn_iris_assignment
```

بدون نیاز به هیچ Toolbox (MATLAB R2016b یا جدیدتر).

## راستی‌آزمایی

- سینتکس هر ۴ فایل با `miss_hit` بررسی شد — بدون خطا
- نتایج با بازپیاده‌سازی مستقل Python/NumPy تطبیق داده شد
- اجرای واقعی در MATLAB به عهدهٔ دانشجو (Octave در محیط ساخت در دسترس نبود)
