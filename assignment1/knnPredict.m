function predictedLabels = knnPredict(X_train, y_train, X_test, K)
% knnPredict  پیش‌بینی برچسب نمونه‌های تست با الگوریتم K-Nearest Neighbors.
%   ورودی:  X_train   ماتریس مشخصه‌های آموزش (nTrain × nFeatures)
%           y_train   برچسب‌های آموزش (nTrain × 1)
%           X_test    ماتریس مشخصه‌های تست (nTest × nFeatures)
%           K         تعداد همسایه‌های نزدیک
%   خروجی:  predictedLabels برچسب پیش‌بینی‌شده هر نمونه تست (nTest × 1)
%   روش:    برای هر نمونه تست، فاصله تا همه نمونه‌های آموزش محاسبه می‌شود،
%           K همسایه نزدیک‌تر انتخاب و برچسب با رأی اکثریت (Majority Vote)
%           تعیین می‌گردد.
nTest = size(X_test, 1);                 % تعداد نمونه‌های تست
nTrain = size(X_train, 1);               % تعداد نمونه‌های آموزش
predictedLabels = zeros(nTest, 1);       % بردار خروجی (خالی، برای پر شدن)
for i = 1:nTest                          % حلقه روی تک‌تک نمونه‌های تست
    distances = zeros(nTrain, 1);        % بردار فاصله تا همه نمونه‌های آموزش (خالی)
    for j = 1:nTrain                     % حلقه روی تک‌تک نمونه‌های آموزش
        distances(j) = euclideanDistance(X_test(i, :), X_train(j, :));  % فاصله نمونه تست i تا آموزش j
    end
    [~, sortedIdx] = sort(distances);    % مرتب‌سازی صعودی فاصله‌ها -> اندیس همسایه‌ها از نزدیک‌ترین
    neighborLabels = y_train(sortedIdx(1:K));  % برچسب K همسایه نزدیک‌تر
    predictedLabels(i) = mode(neighborLabels); % رأی اکثریت (در تساوی، کوچک‌ترین برچسب)
end
end
