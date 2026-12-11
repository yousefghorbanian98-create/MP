function acc = computeAccuracy(y_true, y_pred)
% computeAccuracy  دقت طبقه‌بندی را محاسبه می‌کند.
%   ورودی:  y_true برچسب‌های واقعی، y_pred برچسب‌های پیش‌بینی‌شده
%   خروجی:  acc = (تعداد پیش‌بینی‌های درست) / (تعداد کل نمونه‌ها)
correct = sum(y_true == y_pred);   % شمارش پیش‌بینی‌های درست (مقایسه مؤلفه‌به‌مؤلفه)
acc = correct / numel(y_true);     % دقت = نسبت درست‌ها به کل نمونه‌ها
end
