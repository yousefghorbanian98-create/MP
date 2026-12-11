%% =========================================================================
%  Assignment 1 - Neural Networks Course
%  Iris flower classification with the K-Nearest Neighbors (KNN) algorithm
%  -------------------------------------------------------------------------
%  Problem statement:
%    1) Download / load the Iris dataset (150 samples, 4 features each).
%    2) The task is to identify TWO flower classes:
%         flower 1 = Iris setosa , flower 2 = Iris versicolor.
%    3) Separate 30 samples as the TEST set (15 from flower 1 + 15 from
%       flower 2). The remaining 70 samples form the TRAINING set.
%    4) Run KNN with K = 1, 3, 5, 7 and report the accuracy for each K.
%
%  File layout (modular style inspired by open-source MATLAB projects,
%  mainly theblixguy/Fisher-Iris-kNN-Classifier, licensed GPL-3.0):
%    knn_iris_assignment.m -> main script (this file)
%    euclideanDistance.m   -> Euclidean distance between two samples
%    knnPredict.m          -> KNN prediction for the test samples
%    computeAccuracy.m     -> classification accuracy
%
%  Requirements: base MATLAB R2016b or newer (string arrays, readtable).
%  No toolbox is required.
% =========================================================================

%% ---------- Step 1: load the Iris dataset ----------
data = readtable('iris.csv');                    % read the CSV file: 150 samples
X_all = data{:, 1:4};                            % feature matrix: 150 x 4 (sepal/petal length & width)
species = data.Species;                          % species name of every sample (text column)
y_all = zeros(height(data), 1);                  % numeric label vector (preallocated)
y_all(species == "setosa")     = 1;              % flower 1 -> label 1
y_all(species == "versicolor") = 2;              % flower 2 -> label 2
y_all(species == "virginica")  = 3;              % third species -> label 3 (unused here)

%% ---------- Step 2: keep only the two classes of this assignment ----------
binaryMask = y_all <= 2;                         % keep setosa and versicolor only
X = X_all(binaryMask, :);                        % features of the two flowers: 100 x 4
y = y_all(binaryMask);                           % labels of the two flowers: 100 x 1
fprintf('Two-flower dataset: %d samples, %d features\n', size(X, 1), size(X, 2));

%% ---------- Step 3: split into training and test sets ----------
rng(42);                                         % fixed seed -> reproducible split
idxFlower1 = find(y == 1);                       % indices of flower 1 (setosa)
idxFlower2 = find(y == 2);                       % indices of flower 2 (versicolor)
testIdx1 = idxFlower1(randperm(numel(idxFlower1), 15));  % 15 random samples of flower 1 -> test
testIdx2 = idxFlower2(randperm(numel(idxFlower2), 15));  % 15 random samples of flower 2 -> test
testIdx  = sort([testIdx1 testIdx2]);            % final test indices (30 samples)
trainIdx = setdiff(1:numel(y), testIdx);         % all remaining samples -> training (70)
X_train = X(trainIdx, :);                        % training features: 70 x 4
y_train = y(trainIdx);                           % training labels:   70 x 1
X_test  = X(testIdx, :);                         % test features:     30 x 4
y_test  = y(testIdx);                            % true test labels:  30 x 1
fprintf('Training: %d samples | Test: %d samples (flower 1: %d, flower 2: %d)\n', ...
        size(X_train, 1), size(X_test, 1), ...
        sum(y_test == 1), sum(y_test == 2));

%% ---------- Step 4: run KNN for K = 1, 3, 5, 7 ----------
K_values = [1, 3, 5, 7];                         % the K values required by the assignment
results = zeros(numel(K_values), 3);             % results table: [K, correct, accuracy]
fprintf('\n%-6s %-10s %-10s\n', 'K', 'Correct', 'Accuracy');   % table header
fprintf('%s\n', repmat('-', 1, 32));             % table separator
for t = 1:numel(K_values)                        % loop over the K values
    K = K_values(t);                             % current number of neighbors
    y_pred = knnPredict(X_train, y_train, X_test, K);  % KNN prediction for the test set
    acc = computeAccuracy(y_test, y_pred);       % accuracy of this K
    correct = sum(y_pred == y_test);             % number of correct predictions
    results(t, :) = [K, correct, acc];           % store the row [K, correct, accuracy]
    fprintf('%-6d %-10d %-10.4f\n', K, correct, acc);  % print this row
end

%% ---------- Step 5: final summary table ----------
fprintf('\nFinal table - KNN accuracy on the 30-sample test set:\n');
fprintf('%-6s %-12s %-10s\n', 'K', 'Correct/30', 'Accuracy');
fprintf('%s\n', repmat('-', 1, 36));
for t = 1:size(results, 1)                       % loop over the result rows
    fprintf('%-6d %-12s %-10.4f\n', results(t, 1), ...
            sprintf('%d/30', results(t, 2)), results(t, 3));
end

%% ---------- Step 6 (optional): accuracy-vs-K bar chart ----------
figure('Name', 'KNN accuracy for different K');
bar(results(:, 1), results(:, 3) * 100);         % bar chart of accuracy in percent
ylim([80 105]);                                  % zoom the y-axis around the results
xlabel('K (number of neighbors)');               % x-axis label
ylabel('Accuracy (%)');                          % y-axis label
title('KNN accuracy for K = 1, 3, 5, 7 (test set n = 30)');
grid on;                                         % light grid for readability
