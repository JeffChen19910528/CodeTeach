import type { Chapter } from "../types";

const chapters: Chapter[] = [
  {
    id: "intro",
    title: { "zh-TW": "入門介紹", en: "Introduction" },
    lessons: [
      {
        id: "hello-world",
        title: { "zh-TW": "Hello World", en: "Hello World" },
        content: {
          "zh-TW": `## R 語言簡介

R 是專為**統計分析**與**資料視覺化**設計的語言，廣泛用於學術研究和資料科學。

使用 \`print()\` 或直接輸入表達式來輸出結果。`,
          en: `## Introduction to R

R is a language designed for **statistical analysis** and **data visualization**, widely used in academia and data science.

Use \`print()\` or just type an expression to see output.`,
        },
        defaultCode: `print("Hello, World!")

# 基本運算
x <- 10
y <- 3
cat("Sum:", x + y, "\\n")
cat("Mean of 1:10 =", mean(1:10), "\\n")`,
      },
      {
        id: "vectors",
        title: { "zh-TW": "向量", en: "Vectors" },
        content: {
          "zh-TW": `## 向量（Vector）

向量是 R 的基本資料結構，使用 \`c()\` 建立。

\`\`\`r
nums <- c(1, 2, 3, 4, 5)
mean(nums)   # 平均值
sum(nums)    # 總和
\`\`\`

R 的運算符號是**向量化**的，不需要迴圈：
\`\`\`r
nums * 2   # 每個元素乘以 2
\`\`\``,
          en: `## Vectors

Vectors are R's fundamental data structure, created with \`c()\`.

\`\`\`r
nums <- c(1, 2, 3, 4, 5)
mean(nums)   # average
sum(nums)    # sum
\`\`\`

R operations are **vectorized** — no loops needed:
\`\`\`r
nums * 2   # multiply each element by 2
\`\`\``,
        },
        defaultCode: `nums <- c(4, 7, 2, 9, 1, 5)

cat("Values:", nums, "\\n")
cat("Sum:", sum(nums), "\\n")
cat("Mean:", mean(nums), "\\n")
cat("Max:", max(nums), "\\n")
cat("Sorted:", sort(nums), "\\n")`,
      },
      {
        id: "variables",
        title: { "zh-TW": "變數與型別", en: "Variables & Types" },
        content: {
          "zh-TW": `## 變數與基本型別

R 使用 \`<-\` 作為賦值運算子（也可以使用 \`=\`）。

### 基本資料型別

| 型別 | 說明 | 範例 |
|------|------|------|
| numeric | 數值（含小數） | \`3.14\` |
| integer | 整數（加 L） | \`5L\` |
| character | 字串 | \`"hello"\` |
| logical | 布林值 | \`TRUE / FALSE\` |

使用 \`class()\` 檢查型別：
\`\`\`r
x <- 42
class(x)       # "numeric"
class("hi")    # "character"
class(TRUE)    # "logical"
\`\`\`

### 基本算術運算

| 運算子 | 說明 |
|--------|------|
| \`+\` \`-\` \`*\` \`/\` | 加減乘除 |
| \`^\` | 次方 |
| \`%%\` | 餘數 |
| \`%/%\` | 整數除法 |`,
          en: `## Variables and Basic Types

R uses \`<-\` as the assignment operator (you can also use \`=\`).

### Basic Data Types

| Type | Description | Example |
|------|-------------|---------|
| numeric | Numbers (with decimals) | \`3.14\` |
| integer | Whole numbers (append L) | \`5L\` |
| character | Strings | \`"hello"\` |
| logical | Boolean values | \`TRUE / FALSE\` |

Use \`class()\` to check the type:
\`\`\`r
x <- 42
class(x)       # "numeric"
class("hi")    # "character"
class(TRUE)    # "logical"
\`\`\`

### Basic Arithmetic

| Operator | Description |
|----------|-------------|
| \`+\` \`-\` \`*\` \`/\` | Add, subtract, multiply, divide |
| \`^\` | Exponentiation |
| \`%%\` | Modulo (remainder) |
| \`%/%\` | Integer division |`,
        },
        defaultCode: `# 賦值兩種方式
a <- 10
b = 3.14

cat("a =", a, "  class:", class(a), "\\n")
cat("b =", b, "  class:", class(b), "\\n")

# 整數與字串
n <- 7L
msg <- "R 語言"
flag <- TRUE

cat("n =", n, "  class:", class(n), "\\n")
cat("msg =", msg, "  class:", class(msg), "\\n")
cat("flag =", flag, "  class:", class(flag), "\\n")

# 基本算術
cat("\\n--- 算術運算 ---\\n")
cat("10 + 3 =", 10 + 3, "\\n")
cat("10 - 3 =", 10 - 3, "\\n")
cat("10 * 3 =", 10 * 3, "\\n")
cat("10 / 3 =", 10 / 3, "\\n")
cat("10 ^ 3 =", 10 ^ 3, "\\n")
cat("10 %% 3 =", 10 %% 3, "\\n")
cat("10 %/% 3 =", 10 %/% 3, "\\n")`,
      },
      {
        id: "operators",
        title: { "zh-TW": "運算子", en: "Operators" },
        content: {
          "zh-TW": `## 運算子

### 比較運算子

\`\`\`r
5 > 3    # TRUE
5 == 5   # TRUE
5 != 4   # TRUE
5 >= 6   # FALSE
\`\`\`

### 邏輯運算子

| 運算子 | 說明 |
|--------|------|
| \`&\` | 且（向量化） |
| \`|\` | 或（向量化） |
| \`!\` | 非 |
| \`&&\` | 且（單一值，短路求值） |
| \`||\` | 或（單一值，短路求值） |

### 字串串接：paste()

\`\`\`r
paste("Hello", "World")          # "Hello World"
paste("a", "b", sep = "-")       # "a-b"
paste0("x", 1:3)                 # "x1" "x2" "x3"
\`\`\``,
          en: `## Operators

### Comparison Operators

\`\`\`r
5 > 3    # TRUE
5 == 5   # TRUE
5 != 4   # TRUE
5 >= 6   # FALSE
\`\`\`

### Logical Operators

| Operator | Description |
|----------|-------------|
| \`&\` | AND (vectorized) |
| \`|\` | OR (vectorized) |
| \`!\` | NOT |
| \`&&\` | AND (scalar, short-circuit) |
| \`||\` | OR (scalar, short-circuit) |

### String Concatenation: paste()

\`\`\`r
paste("Hello", "World")          # "Hello World"
paste("a", "b", sep = "-")       # "a-b"
paste0("x", 1:3)                 # "x1" "x2" "x3"
\`\`\``,
        },
        defaultCode: `# 比較運算子
cat("--- 比較 ---\\n")
cat("5 > 3 :", 5 > 3, "\\n")
cat("5 == 5 :", 5 == 5, "\\n")
cat("5 != 4 :", 5 != 4, "\\n")
cat("5 >= 6 :", 5 >= 6, "\\n")

# 邏輯運算子
cat("\\n--- 邏輯 ---\\n")
cat("TRUE & FALSE :", TRUE & FALSE, "\\n")
cat("TRUE | FALSE :", TRUE | FALSE, "\\n")
cat("!TRUE :", !TRUE, "\\n")

# 向量化邏輯
x <- c(1, 5, 3, 8, 2)
cat("\\nx > 2 & x < 7 :", x > 2 & x < 7, "\\n")
cat("x[x > 2 & x < 7] :", x[x > 2 & x < 7], "\\n")

# 字串串接
cat("\\n--- paste ---\\n")
cat(paste("Hello", "World"), "\\n")
cat(paste("score", 95, sep = ": "), "\\n")
cat(paste0("item", 1:4), "\\n")`,
      },
    ],
  },
  {
    id: "control",
    title: { "zh-TW": "流程控制", en: "Control Flow" },
    lessons: [
      {
        id: "conditionals",
        title: { "zh-TW": "條件判斷", en: "Conditionals" },
        content: {
          "zh-TW": `## 條件判斷

### if / else if / else

\`\`\`r
score <- 75

if (score >= 90) {
  cat("優秀\\n")
} else if (score >= 60) {
  cat("及格\\n")
} else {
  cat("不及格\\n")
}
\`\`\`

### ifelse()：向量化條件

\`ifelse(條件, 真時的值, 假時的值)\` 可一次處理整個向量：

\`\`\`r
scores <- c(85, 42, 90, 55, 78)
result <- ifelse(scores >= 60, "pass", "fail")
print(result)
\`\`\``,
          en: `## Conditionals

### if / else if / else

\`\`\`r
score <- 75

if (score >= 90) {
  cat("Excellent\\n")
} else if (score >= 60) {
  cat("Pass\\n")
} else {
  cat("Fail\\n")
}
\`\`\`

### ifelse(): Vectorized Conditional

\`ifelse(condition, value_if_true, value_if_false)\` processes an entire vector at once:

\`\`\`r
scores <- c(85, 42, 90, 55, 78)
result <- ifelse(scores >= 60, "pass", "fail")
print(result)
\`\`\``,
        },
        defaultCode: `# if / else if / else
score <- 75

if (score >= 90) {
  cat("等級：優秀\\n")
} else if (score >= 75) {
  cat("等級：良好\\n")
} else if (score >= 60) {
  cat("等級：及格\\n")
} else {
  cat("等級：不及格\\n")
}

# ifelse() 向量化
scores <- c(95, 42, 68, 88, 50, 73)
grades <- ifelse(scores >= 90, "A",
          ifelse(scores >= 75, "B",
          ifelse(scores >= 60, "C", "F")))

cat("\\n分數:", scores, "\\n")
cat("等級:", grades, "\\n")`,
      },
      {
        id: "loops",
        title: { "zh-TW": "迴圈", en: "Loops" },
        content: {
          "zh-TW": `## 迴圈

### for 迴圈

\`\`\`r
for (i in 1:5) {
  cat(i, "\\n")
}

# 遍歷向量
fruits <- c("apple", "banana", "cherry")
for (f in fruits) {
  cat(f, "\\n")
}
\`\`\`

### while 迴圈

\`\`\`r
count <- 1
while (count <= 5) {
  cat(count, "\\n")
  count <- count + 1
}
\`\`\`

### break 與 next

- \`break\`：跳出迴圈
- \`next\`：跳過本次，繼續下一次（相當於其他語言的 \`continue\`）

\`\`\`r
for (i in 1:10) {
  if (i %% 2 == 0) next   # 跳過偶數
  if (i > 7) break         # 超過 7 就停止
  cat(i, "\\n")
}
\`\`\``,
          en: `## Loops

### for Loop

\`\`\`r
for (i in 1:5) {
  cat(i, "\\n")
}

# Iterate over a vector
fruits <- c("apple", "banana", "cherry")
for (f in fruits) {
  cat(f, "\\n")
}
\`\`\`

### while Loop

\`\`\`r
count <- 1
while (count <= 5) {
  cat(count, "\\n")
  count <- count + 1
}
\`\`\`

### break and next

- \`break\`: exit the loop
- \`next\`: skip current iteration and continue (like \`continue\` in other languages)

\`\`\`r
for (i in 1:10) {
  if (i %% 2 == 0) next   # skip even numbers
  if (i > 7) break         # stop when i > 7
  cat(i, "\\n")
}
\`\`\``,
        },
        defaultCode: `# for 迴圈：累加
total <- 0
for (i in 1:10) {
  total <- total + i
}
cat("1 到 10 的總和:", total, "\\n")

# while 迴圈：找到第一個大於 50 的平方數
n <- 1
while (n^2 <= 50) {
  n <- n + 1
}
cat("第一個平方大於 50 的數:", n, "(", n^2, ")\\n")

# break 與 next
cat("\\n1~20 中，3 的倍數但不是 9 的倍數：")
for (i in 1:20) {
  if (i %% 9 == 0) next   # 跳過 9 的倍數
  if (i %% 3 == 0) cat(i, "")
}
cat("\\n")`,
      },
    ],
  },
  {
    id: "functions",
    title: { "zh-TW": "函式", en: "Functions" },
    lessons: [
      {
        id: "functions",
        title: { "zh-TW": "自訂函式", en: "Custom Functions" },
        content: {
          "zh-TW": `## 自訂函式

使用 \`function()\` 關鍵字定義函式。

### 基本語法

\`\`\`r
greet <- function(name) {
  cat("Hello,", name, "\\n")
}
greet("Alice")
\`\`\`

### return() 與預設引數

\`\`\`r
power <- function(base, exp = 2) {
  return(base ^ exp)
}
power(3)      # 9（exp 預設為 2）
power(2, 10)  # 1024
\`\`\`

### 回傳多個值（使用 list）

\`\`\`r
stats <- function(x) {
  list(mean = mean(x), sd = sd(x), n = length(x))
}
result <- stats(c(2, 4, 6, 8))
cat("平均:", result$mean, "\\n")
\`\`\``,
          en: `## Custom Functions

Use the \`function()\` keyword to define functions.

### Basic Syntax

\`\`\`r
greet <- function(name) {
  cat("Hello,", name, "\\n")
}
greet("Alice")
\`\`\`

### return() and Default Arguments

\`\`\`r
power <- function(base, exp = 2) {
  return(base ^ exp)
}
power(3)      # 9 (exp defaults to 2)
power(2, 10)  # 1024
\`\`\`

### Returning Multiple Values (using list)

\`\`\`r
stats <- function(x) {
  list(mean = mean(x), sd = sd(x), n = length(x))
}
result <- stats(c(2, 4, 6, 8))
cat("Mean:", result$mean, "\\n")
\`\`\``,
        },
        defaultCode: `# 基本函式
greet <- function(name) {
  cat("Hello,", name, "!\\n")
}
greet("Alice")
greet("Bob")

# 有預設引數的函式
power <- function(base, exp = 2) {
  return(base ^ exp)
}
cat("power(3) =", power(3), "\\n")
cat("power(2, 10) =", power(2, 10), "\\n")

# 回傳多個值
describe <- function(x) {
  list(
    mean  = mean(x),
    sd    = sd(x),
    min   = min(x),
    max   = max(x)
  )
}

data <- c(12, 7, 19, 3, 15, 8)
res <- describe(data)
cat("\\n資料描述統計\\n")
cat("平均:", res$mean, "\\n")
cat("標準差:", res$sd, "\\n")
cat("最小:", res$min, "  最大:", res$max, "\\n")`,
      },
      {
        id: "apply",
        title: { "zh-TW": "Apply 函式族", en: "Apply Family" },
        content: {
          "zh-TW": `## Apply 函式族

Apply 函式族讓你不需要顯式迴圈，就能對資料結構批次套用函式。

### sapply()：回傳向量或矩陣

\`\`\`r
nums <- 1:5
sapply(nums, function(x) x^2)   # 1 4 9 16 25
\`\`\`

### lapply()：回傳 list

\`\`\`r
words <- c("hello", "world")
lapply(words, toupper)
# list: "HELLO", "WORLD"
\`\`\`

### apply()：對矩陣的列或欄操作

\`\`\`r
m <- matrix(1:12, nrow = 3)
apply(m, 1, sum)   # MARGIN=1 → 對每列加總
apply(m, 2, sum)   # MARGIN=2 → 對每欄加總
\`\`\``,
          en: `## Apply Family

The apply family lets you apply functions over data structures without explicit loops.

### sapply(): Returns a vector or matrix

\`\`\`r
nums <- 1:5
sapply(nums, function(x) x^2)   # 1 4 9 16 25
\`\`\`

### lapply(): Returns a list

\`\`\`r
words <- c("hello", "world")
lapply(words, toupper)
# list: "HELLO", "WORLD"
\`\`\`

### apply(): Over rows or columns of a matrix

\`\`\`r
m <- matrix(1:12, nrow = 3)
apply(m, 1, sum)   # MARGIN=1 → sum each row
apply(m, 2, sum)   # MARGIN=2 → sum each column
\`\`\``,
        },
        defaultCode: `# sapply：回傳向量
squares <- sapply(1:6, function(x) x^2)
cat("平方數:", squares, "\\n")

# lapply：回傳 list，再用 unlist 攤平
words <- c("apple", "banana", "cherry")
upper_list <- lapply(words, toupper)
cat("大寫:", unlist(upper_list), "\\n")

# apply：對矩陣操作
m <- matrix(1:12, nrow = 3)
cat("\\n矩陣:\\n")
print(m)
cat("每列總和:", apply(m, 1, sum), "\\n")
cat("每欄平均:", apply(m, 2, mean), "\\n")

# 自訂函式搭配 sapply
classify <- function(x) {
  if (x >= 90) "A" else if (x >= 60) "B" else "C"
}
scores <- c(95, 58, 73, 88, 42)
grades <- sapply(scores, classify)
cat("\\n分數:", scores, "\\n")
cat("等級:", grades, "\\n")`,
      },
    ],
  },
  {
    id: "data",
    title: { "zh-TW": "資料分析", en: "Data Analysis" },
    lessons: [
      {
        id: "data-frames",
        title: { "zh-TW": "資料框", en: "Data Frames" },
        content: {
          "zh-TW": `## 資料框（Data Frame）

資料框是 R 最常用的表格型資料結構，每欄可以有不同型別。

### 建立資料框

\`\`\`r
df <- data.frame(
  name = c("Alice", "Bob", "Carol"),
  age  = c(25, 30, 22),
  pass = c(TRUE, TRUE, FALSE)
)
\`\`\`

### 常用操作

| 函式/語法 | 說明 |
|-----------|------|
| \`nrow(df)\` | 列數 |
| \`ncol(df)\` | 欄數 |
| \`df$name\` | 取出欄位 |
| \`str(df)\` | 結構摘要 |
| \`df[df$age > 25, ]\` | 篩選列 |`,
          en: `## Data Frames

Data frames are R's most common tabular data structure; each column can have a different type.

### Creating a Data Frame

\`\`\`r
df <- data.frame(
  name = c("Alice", "Bob", "Carol"),
  age  = c(25, 30, 22),
  pass = c(TRUE, TRUE, FALSE)
)
\`\`\`

### Common Operations

| Syntax | Description |
|--------|-------------|
| \`nrow(df)\` | Number of rows |
| \`ncol(df)\` | Number of columns |
| \`df$name\` | Access a column |
| \`str(df)\` | Structure summary |
| \`df[df$age > 25, ]\` | Filter rows |`,
        },
        defaultCode: `# 建立資料框
df <- data.frame(
  name   = c("Alice", "Bob", "Carol", "Dave", "Eve"),
  score  = c(88, 72, 95, 61, 83),
  passed = c(TRUE, TRUE, TRUE, FALSE, TRUE),
  stringsAsFactors = FALSE
)

cat("列數:", nrow(df), "  欄數:", ncol(df), "\\n\\n")

# 結構摘要
str(df)

# 取出欄位
cat("\\n姓名欄位:", df$name, "\\n")
cat("平均分數:", mean(df$score), "\\n")

# 篩選
cat("\\n分數 >= 85 的學生:\\n")
print(df[df$score >= 85, ])`,
      },
      {
        id: "strings",
        title: { "zh-TW": "字串處理", en: "String Manipulation" },
        content: {
          "zh-TW": `## 字串處理

R 提供許多內建函式來操作字串。

| 函式 | 說明 | 範例 |
|------|------|------|
| \`nchar(x)\` | 字串長度 | \`nchar("hello")\` → 5 |
| \`toupper(x)\` | 轉大寫 | \`toupper("hi")\` → "HI" |
| \`tolower(x)\` | 轉小寫 | \`tolower("HI")\` → "hi" |
| \`substr(x, start, stop)\` | 取子字串 | \`substr("hello", 2, 4)\` → "ell" |
| \`gsub(pattern, replacement, x)\` | 全部取代 | \`gsub("l", "L", "hello")\` → "heLLo" |
| \`paste()\` | 串接字串 | \`paste("a", "b")\` → "a b" |

### 正規表達式

\`gsub()\` 支援正規表達式：
\`\`\`r
gsub("[aeiou]", "*", "hello world")  # "h*ll* w*rld"
\`\`\``,
          en: `## String Manipulation

R provides many built-in functions for working with strings.

| Function | Description | Example |
|----------|-------------|---------|
| \`nchar(x)\` | String length | \`nchar("hello")\` → 5 |
| \`toupper(x)\` | To uppercase | \`toupper("hi")\` → "HI" |
| \`tolower(x)\` | To lowercase | \`tolower("HI")\` → "hi" |
| \`substr(x, start, stop)\` | Extract substring | \`substr("hello", 2, 4)\` → "ell" |
| \`gsub(pattern, replacement, x)\` | Replace all | \`gsub("l", "L", "hello")\` → "heLLo" |
| \`paste()\` | Concatenate | \`paste("a", "b")\` → "a b" |

### Regular Expressions

\`gsub()\` supports regex:
\`\`\`r
gsub("[aeiou]", "*", "hello world")  # "h*ll* w*rld"
\`\`\``,
        },
        defaultCode: `text <- "Hello, R Programming World!"

cat("原始字串:", text, "\\n")
cat("長度:", nchar(text), "\\n")
cat("大寫:", toupper(text), "\\n")
cat("小寫:", tolower(text), "\\n")
cat("子字串 [8,9]:", substr(text, 8, 8), "\\n")

# gsub 取代
cat("\\n取代 'l' 為 'L':", gsub("l", "L", text), "\\n")
cat("移除母音:", gsub("[aeiouAEIOU]", "", text), "\\n")

# paste 串接
words <- c("data", "science", "with", "R")
cat("\\npaste:", paste(words, collapse = " "), "\\n")
cat("paste0:", paste0(words, collapse = "-"), "\\n")

# 向量化字串操作
names <- c("alice", "bob", "carol")
cat("\\n名字大寫:", toupper(names), "\\n")
cat("名字長度:", nchar(names), "\\n")`,
      },
    ],
  },
  {
    id: "leetcode",
    title: { "zh-TW": "LeetCode 演算法練習", en: "LeetCode Algorithm Exercises" },
    lessons: [
      {
        id: "two-sum",
        title: { "zh-TW": "#1 兩數之和", en: "#1 Two Sum" },
        content: {
          "zh-TW": `## LeetCode #1 — Two Sum（兩數之和）

給定整數陣列 \`nums\` 和目標值 \`target\`，回傳兩個數字的索引，使其相加等於 target。

**R 解法：使用具名 list 模擬雜湊表**

\`\`\`r
seen <- list()
seen[["7"]] <- 1   # 儲存值與索引
\`\`\`

R 的 list 可用字元鍵存取，達到 O(1) 查找效果。`,
          en: `## LeetCode #1 — Two Sum

Given an integer array \`nums\` and a \`target\`, return the indices of the two numbers that add up to target.

**R approach: use a named list as a hash map**

\`\`\`r
seen <- list()
seen[["7"]] <- 1   # store value -> index
\`\`\`

R's named list provides O(1) lookup by character key.`,
        },
        defaultCode: `twoSum <- function(nums, target) {
  seen <- list()
  for (i in seq_along(nums)) {
    complement <- target - nums[i]
    key <- as.character(complement)
    if (!is.null(seen[[key]])) {
      return(c(seen[[key]] - 1L, i - 1L))  # 0-indexed
    }
    seen[[as.character(nums[i])]] <- i
  }
  NULL
}

cat("twoSum([2,7,11,15], 9):", twoSum(c(2,7,11,15), 9), "\\n")  # 0 1
cat("twoSum([3,2,4], 6):",    twoSum(c(3,2,4), 6), "\\n")       # 1 2`,
        exercise: {
          question: {
            "zh-TW": "修改 twoSum，使其回傳 1-indexed 結果（R 慣例），並驗證 twoSum(c(1,5,3,7), 8) 應回傳 c(2,4)。",
            en: "Modify twoSum to return 1-indexed results (R convention), then verify twoSum(c(1,5,3,7), 8) returns c(2,4).",
          },
          hint: {
            "zh-TW": "把 - 1L 移除，直接回傳 c(seen[[key]], i)",
            en: "Remove the - 1L, return c(seen[[key]], i) directly",
          },
          answer: `twoSum <- function(nums, target) {
  seen <- list()
  for (i in seq_along(nums)) {
    complement <- target - nums[i]
    key <- as.character(complement)
    if (!is.null(seen[[key]])) {
      return(c(seen[[key]], i))
    }
    seen[[as.character(nums[i])]] <- i
  }
  NULL
}
cat(twoSum(c(1,5,3,7), 8), "\\n")  # 2 4`,
        },
      },
      {
        id: "max-subarray",
        title: { "zh-TW": "#53 最大子陣列", en: "#53 Maximum Subarray" },
        content: {
          "zh-TW": `## LeetCode #53 — Maximum Subarray（最大子陣列）

找出連續子陣列的最大總和（Kadane's Algorithm）。

**R 的向量化寫法：**

\`\`\`r
max(nums[i], current + nums[i])
\`\`\`

R 內建 \`max()\` 可直接比較兩個純量，無需自訂函式。`,
          en: `## LeetCode #53 — Maximum Subarray

Find the contiguous subarray with the largest sum (Kadane's Algorithm).

**R vectorized comparison:**

\`\`\`r
max(nums[i], current + nums[i])
\`\`\`

R's built-in \`max()\` compares two scalars directly.`,
        },
        defaultCode: `maxSubArray <- function(nums) {
  current <- nums[1]
  best    <- nums[1]
  for (i in seq_along(nums)[-1]) {
    current <- max(nums[i], current + nums[i])
    best    <- max(best, current)
  }
  best
}

cat("[-2,1,-3,4,-1,2,1,-5,4] →", maxSubArray(c(-2,1,-3,4,-1,2,1,-5,4)), "\\n") # 6
cat("[1] →",                       maxSubArray(c(1)), "\\n")                     # 1
cat("[-1,-2,-3] →",                maxSubArray(c(-1,-2,-3)), "\\n")              # -1`,
        exercise: {
          question: {
            "zh-TW": "修改函式，同時回傳最大子陣列的起始與結束索引（1-indexed），以及最大和。測試輸入 c(-2,1,-3,4,-1,2,1,-5,4)，應得 start=4, end=7, sum=6。",
            en: "Modify the function to also return the start and end indices (1-indexed) of the max subarray. For c(-2,1,-3,4,-1,2,1,-5,4), expect start=4, end=7, sum=6.",
          },
          hint: {
            "zh-TW": "追蹤 tempStart（目前起點），更新 best 時同步更新 start/end",
            en: "Track tempStart (current start); when updating best, also update start/end",
          },
          answer: `maxSubArrayDetail <- function(nums) {
  current <- nums[1]; best <- nums[1]
  tempStart <- 1; start <- 1; end <- 1
  for (i in seq_along(nums)[-1]) {
    if (nums[i] > current + nums[i]) {
      current <- nums[i]; tempStart <- i
    } else {
      current <- current + nums[i]
    }
    if (current > best) {
      best <- current; start <- tempStart; end <- i
    }
  }
  list(sum = best, start = start, end = end)
}
res <- maxSubArrayDetail(c(-2,1,-3,4,-1,2,1,-5,4))
cat("sum:", res$sum, "start:", res$start, "end:", res$end, "\\n")`,
        },
      },
      {
        id: "climbing-stairs",
        title: { "zh-TW": "#70 爬樓梯", en: "#70 Climbing Stairs" },
        content: {
          "zh-TW": `## LeetCode #70 — Climbing Stairs（爬樓梯）

每次可走 1 或 2 階，爬到第 n 階共有幾種方法？答案即 Fibonacci 數列。

**R 特色：可用向量一次計算所有 n 的答案**

\`\`\`r
dp <- c(1, 2)
for (i in 3:n) dp[i] <- dp[i-1] + dp[i-2]
\`\`\``,
          en: `## LeetCode #70 — Climbing Stairs

You can climb 1 or 2 steps at a time — how many ways to reach the nth step? The answer is Fibonacci.

**R feature: compute all values up to n in one vector**

\`\`\`r
dp <- c(1, 2)
for (i in 3:n) dp[i] <- dp[i-1] + dp[i-2]
\`\`\``,
        },
        defaultCode: `climbStairs <- function(n) {
  if (n <= 2) return(n)
  a <- 1L; b <- 2L
  for (i in 3:n) {
    temp <- a + b
    a <- b
    b <- temp
  }
  b
}

for (n in 1:10) {
  cat(sprintf("climbStairs(%2d) = %d\\n", n, climbStairs(n)))
}`,
        exercise: {
          question: {
            "zh-TW": "用遞迴加記憶化（memoization）重寫 climbStairs。建立一個環境或具名向量快取已計算的結果，驗證 climbStairs(30) = 1346269。",
            en: "Rewrite climbStairs using recursion with memoization. Use a named vector or environment to cache results. Verify climbStairs(30) = 1346269.",
          },
          hint: {
            "zh-TW": "在函式外建立 memo <- c()，在函式內用 memo[n] 快取",
            en: "Create memo <- c() outside the function, cache with memo[n] inside",
          },
          answer: `memo <- integer(0)
climbStairs <- function(n) {
  if (n <= 2) return(n)
  if (!is.na(memo[n])) return(memo[n])
  result <- climbStairs(n - 1) + climbStairs(n - 2)
  memo[n] <<- result
  result
}
cat("climbStairs(30) =", climbStairs(30), "\\n")  # 1346269`,
        },
      },
      {
        id: "valid-parentheses",
        title: { "zh-TW": "#20 有效的括號", en: "#20 Valid Parentheses" },
        content: {
          "zh-TW": `## LeetCode #20 — Valid Parentheses（有效的括號）

判斷括號字串是否合法：每個開括號必須有對應的閉括號，且順序正確。

**R 用向量模擬堆疊（Stack）：**

\`\`\`r
stack <- c()
stack <- c(stack, ch)          # push
stack <- stack[-length(stack)] # pop
\`\`\``,
          en: `## LeetCode #20 — Valid Parentheses

Check if a bracket string is valid: every open bracket must have a matching close bracket in correct order.

**R simulates a stack with a vector:**

\`\`\`r
stack <- c()
stack <- c(stack, ch)          # push
stack <- stack[-length(stack)] # pop
\`\`\``,
        },
        defaultCode: `isValid <- function(s) {
  stack <- c()
  chars <- strsplit(s, "")[[1]]
  matching <- list(")" = "(", "]" = "[", "}" = "{")
  for (ch in chars) {
    if (ch %in% c("(", "[", "{")) {
      stack <- c(stack, ch)
    } else {
      if (length(stack) == 0 || stack[length(stack)] != matching[[ch]])
        return(FALSE)
      stack <- stack[-length(stack)]
    }
  }
  length(stack) == 0
}

cat("'()[]{}' →", isValid("()[]{}"), "\\n")   # TRUE
cat("'(]'    →", isValid("(]"),     "\\n")   # FALSE
cat("'{[]}' →", isValid("{[]}"),   "\\n")   # TRUE
cat("'([)]' →", isValid("([)]"),   "\\n")   # FALSE`,
        exercise: {
          question: {
            "zh-TW": "擴充函式：當回傳 FALSE 時，同時印出是哪個位置的括號不匹配（1-indexed）。測試 '([)]' 應印出 position 3 mismatch。",
            en: "Extend the function: when returning FALSE, also print which position has the mismatch (1-indexed). Test '([)]' should print position 3 mismatch.",
          },
          hint: {
            "zh-TW": "在迴圈中用 which(chars == ch)[1] 或直接用迴圈索引 i 追蹤位置",
            en: "Track the loop index i to know the current position when a mismatch is detected",
          },
          answer: `isValid <- function(s) {
  stack <- c(); chars <- strsplit(s, "")[[1]]
  matching <- list(")" = "(", "]" = "[", "}" = "{")
  for (i in seq_along(chars)) {
    ch <- chars[i]
    if (ch %in% c("(", "[", "{")) {
      stack <- c(stack, ch)
    } else {
      if (length(stack) == 0 || stack[length(stack)] != matching[[ch]]) {
        cat("position", i, "mismatch\\n")
        return(FALSE)
      }
      stack <- stack[-length(stack)]
    }
  }
  length(stack) == 0
}
isValid("([)]")`,
        },
      },
      {
        id: "fizzbuzz",
        title: { "zh-TW": "#412 FizzBuzz", en: "#412 FizzBuzz" },
        content: {
          "zh-TW": `## LeetCode #412 — FizzBuzz

輸出 1 到 n，3 的倍數印 "Fizz"，5 的倍數印 "Buzz"，15 的倍數印 "FizzBuzz"，其餘印數字。

**R 向量化寫法（無需迴圈）：**

\`\`\`r
result <- as.character(1:n)
result[1:n %% 3 == 0] <- "Fizz"
result[1:n %% 5 == 0] <- "Buzz"
result[1:n %% 15 == 0] <- "FizzBuzz"
\`\`\`

這是 R 慣用的向量化思維，比迴圈更簡潔高效。`,
          en: `## LeetCode #412 — FizzBuzz

Output 1 to n: multiples of 3 → "Fizz", multiples of 5 → "Buzz", multiples of 15 → "FizzBuzz", others → number.

**R vectorized approach (no loop needed):**

\`\`\`r
result <- as.character(1:n)
result[1:n %% 3 == 0] <- "Fizz"
result[1:n %% 5 == 0] <- "Buzz"
result[1:n %% 15 == 0] <- "FizzBuzz"
\`\`\`

This is idiomatic R — vectorized thinking over explicit loops.`,
        },
        defaultCode: `fizzBuzz <- function(n) {
  result <- as.character(1:n)
  result[1:n %% 3  == 0] <- "Fizz"
  result[1:n %% 5  == 0] <- "Buzz"
  result[1:n %% 15 == 0] <- "FizzBuzz"
  result
}

cat(fizzBuzz(20), sep = "\\n")`,
        exercise: {
          question: {
            "zh-TW": "用 for 迴圈版本重寫 FizzBuzz（不使用向量化），並比較兩種方式的輸出是否完全一致（hint: 用 all(loop_result == vector_result)）。",
            en: "Rewrite FizzBuzz using a for loop (no vectorization), then verify both approaches produce identical output using all(loop_result == vector_result).",
          },
          hint: {
            "zh-TW": "先判斷 i %% 15 == 0，再依序判斷 3 和 5",
            en: "Check i %% 15 == 0 first, then 3 and 5 in order",
          },
          answer: `fizzBuzzLoop <- function(n) {
  result <- character(n)
  for (i in 1:n) {
    if      (i %% 15 == 0) result[i] <- "FizzBuzz"
    else if (i %% 3  == 0) result[i] <- "Fizz"
    else if (i %% 5  == 0) result[i] <- "Buzz"
    else                    result[i] <- as.character(i)
  }
  result
}
fizzBuzzVec <- function(n) {
  r <- as.character(1:n)
  r[1:n%%3==0]<-"Fizz"; r[1:n%%5==0]<-"Buzz"; r[1:n%%15==0]<-"FizzBuzz"; r
}
n <- 30
cat("兩種方法結果相同:", all(fizzBuzzLoop(n) == fizzBuzzVec(n)), "\\n")`,
        },
      },
    ],
  },
  {
    id: "practical-cases",
    title: { "zh-TW": "實用案例", en: "Practical Cases" },
    lessons: [
      {
        id: "descriptive-stats",
        title: { "zh-TW": "描述性統計", en: "Descriptive Statistics" },
        content: {
          "zh-TW": `## 描述性統計

使用 R 內建函式計算完整的描述性統計量：
- 集中趨勢：mean、median、mode
- 離散程度：sd、var、range、IQR
- 分布形狀：skewness（偏態）`,
          en: `## Descriptive Statistics

Uses R built-in functions to compute complete descriptive statistics:
- Central tendency: mean, median, mode
- Dispersion: sd, var, range, IQR
- Shape: skewness`,
        },
        defaultCode: `# 模擬班級成績
set.seed(42)
scores <- c(85, 92, 78, 95, 88, 62, 74, 91, 83, 79,
            70, 96, 55, 87, 72, 89, 67, 93, 81, 76)

cat("=== 描述性統計 ===\\n")
cat(sprintf("樣本數:   %d\\n", length(scores)))
cat(sprintf("平均數:   %.2f\\n", mean(scores)))
cat(sprintf("中位數:   %.2f\\n", median(scores)))
cat(sprintf("標準差:   %.2f\\n", sd(scores)))
cat(sprintf("變異數:   %.2f\\n", var(scores)))
cat(sprintf("最小值:   %d\\n",   min(scores)))
cat(sprintf("最大值:   %d\\n",   max(scores)))
cat(sprintf("全距:     %d\\n",   diff(range(scores))))
cat(sprintf("四分位距: %.2f\\n", IQR(scores)))
cat(sprintf("Q1:       %.2f\\n", quantile(scores, 0.25)))
cat(sprintf("Q3:       %.2f\\n", quantile(scores, 0.75)))

# 等第分布
cat("\\n等第分布:\\n")
grades <- cut(scores, breaks=c(0,59,69,79,89,100),
              labels=c("F","D","C","B","A"), right=TRUE)
print(table(grades))

# summary 快速總覽
cat("\\nsummary():\\n")
print(summary(scores))`,
        exercise: {
          question: {
            "zh-TW": "計算偏態係數（skewness）：skewness = mean((x - mean(x))³) / sd(x)³，並解釋正偏態與負偏態的意義。",
            en: "Calculate the skewness: skewness = mean((x - mean(x))³) / sd(x)³, and explain positive vs negative skew.",
          },
          hint: {
            "zh-TW": "skewness <- mean((scores - mean(scores))^3) / sd(scores)^3",
            en: "skewness <- mean((scores - mean(scores))^3) / sd(scores)^3",
          },
          answer: `skewness <- mean((scores - mean(scores))^3) / sd(scores)^3
cat(sprintf("偏態係數: %.4f\\n", skewness))
cat(if (skewness > 0) "正偏態（右偏）：右側有長尾\\n" else "負偏態（左偏）：左側有長尾\\n")`,
        },
      },
      {
        id: "data-frame-ops",
        title: { "zh-TW": "資料框操作", en: "Data Frame Operations" },
        content: {
          "zh-TW": `## 資料框操作

R 的 **data.frame** 是最常用的資料結構，類似 Excel 試算表：
- 建立與存取資料框
- 新增/刪除欄位
- 排序、篩選
- 群組統計`,
          en: `## Data Frame Operations

R's **data.frame** is the most-used data structure, similar to an Excel spreadsheet:
- Create and access data frames
- Add/remove columns
- Sort and filter
- Group statistics`,
        },
        defaultCode: `# 建立資料框
students <- data.frame(
  name   = c("Alice","Bob","Carol","David","Eve","Frank"),
  score  = c(92, 78, 55, 85, 63, 91),
  gender = c("F","M","F","M","F","M"),
  stringsAsFactors = FALSE
)

cat("=== 原始資料 ===\\n")
print(students)

# 新增欄位：等第
students$grade <- ifelse(students$score >= 90, "A",
                  ifelse(students$score >= 80, "B",
                  ifelse(students$score >= 70, "C",
                  ifelse(students$score >= 60, "D", "F"))))

# 篩選：分數 >= 80
cat("\\n成績 >= 80 的學生:\\n")
print(students[students$score >= 80, ])

# 排序：依分數降序
cat("\\n按分數排序（降序）:\\n")
print(students[order(-students$score), ])

# 群組統計：依性別
cat("\\n依性別統計平均分數:\\n")
print(aggregate(score ~ gender, data=students, FUN=mean))`,
        exercise: {
          question: {
            "zh-TW": "新增一個「通過/不通過」欄位（pass），分數 >= 60 為 TRUE，並計算通過率（%）。",
            en: "Add a 'pass' column where score >= 60 is TRUE, and calculate the pass rate (%).",
          },
          hint: {
            "zh-TW": "students$pass <- students$score >= 60，通過率 = mean(students$pass) * 100",
            en: "students$pass <- students$score >= 60; pass rate = mean(students$pass) * 100",
          },
          answer: `students$pass <- students$score >= 60
pass_rate <- mean(students$pass) * 100
cat(sprintf("通過率: %.1f%%\\n", pass_rate))
print(table(students$pass))`,
        },
      },
      {
        id: "linear-regression",
        title: { "zh-TW": "線性迴歸", en: "Linear Regression" },
        content: {
          "zh-TW": `## 線性迴歸

使用 R 的 \`lm()\` 函式建立簡單線性迴歸模型：

\`\`\`r
model <- lm(y ~ x, data = df)
\`\`\`

- **截距（Intercept）**：x=0 時 y 的預測值
- **斜率（Coefficient）**：x 每增加 1，y 的變化量
- **R²**：模型解釋變異的比例（0~1，越接近 1 越好）`,
          en: `## Linear Regression

Uses R's \`lm()\` function to build a simple linear regression model:

\`\`\`r
model <- lm(y ~ x, data = df)
\`\`\`

- **Intercept**: predicted y when x = 0
- **Slope (Coefficient)**: change in y per unit increase in x
- **R²**: proportion of variance explained (0–1, closer to 1 is better)`,
        },
        defaultCode: `# 模擬資料：讀書時間 vs 考試成績
set.seed(123)
study_hours <- c(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)
exam_score  <- 50 + 5 * study_hours + rnorm(10, 0, 5)

df <- data.frame(hours = study_hours, score = exam_score)

# 建立線性迴歸模型
model <- lm(score ~ hours, data = df)

cat("=== 線性迴歸結果 ===\\n")
cat(sprintf("截距: %.2f\\n", coef(model)[1]))
cat(sprintf("斜率: %.2f（每多讀1小時，分數增加 %.2f 分）\\n",
            coef(model)[2], coef(model)[2]))
cat(sprintf("R²:   %.4f（模型解釋了 %.1f%% 的變異）\\n",
            summary(model)$r.squared,
            summary(model)$r.squared * 100))

# 預測
new_hours <- data.frame(hours = c(3, 7, 12))
preds <- predict(model, newdata = new_hours)
cat("\\n預測值:\\n")
for (i in 1:nrow(new_hours))
  cat(sprintf("  讀書 %d 小時 → 預測分數: %.1f\\n", new_hours$hours[i], preds[i]))`,
        exercise: {
          question: {
            "zh-TW": "新增計算**皮爾森相關係數（cor()）**，分析讀書時間與考試成績的線性相關程度，並解釋結果。",
            en: "Add the **Pearson correlation coefficient (cor())** to analyze the linear relationship between study hours and exam scores, and interpret the result.",
          },
          hint: {
            "zh-TW": "r <- cor(study_hours, exam_score)，r 接近 1 表示強正相關",
            en: "r <- cor(study_hours, exam_score); r close to 1 means strong positive correlation",
          },
          answer: `r <- cor(df$hours, df$score)
cat(sprintf("皮爾森相關係數: %.4f\\n", r))
cat(if (abs(r) > 0.8) "強相關\\n" else if (abs(r) > 0.5) "中等相關\\n" else "弱相關\\n")`,
        },
      },
      {
        id: "data-filter",
        title: { "zh-TW": "資料篩選與彙總", en: "Data Filtering and Aggregation" },
        content: {
          "zh-TW": `## 資料篩選與彙總

使用 R 的向量化運算和 \`apply\` 系列函式高效處理資料：
- 條件篩選
- \`apply\` / \`sapply\` / \`lapply\`
- \`tapply\` 分組統計`,
          en: `## Data Filtering and Aggregation

Uses R's vectorized operations and \`apply\` family for efficient data processing:
- Conditional filtering
- \`apply\` / \`sapply\` / \`lapply\`
- \`tapply\` for group statistics`,
        },
        defaultCode: `# 銷售資料
sales <- data.frame(
  product  = c("A","B","C","A","B","C","A","B"),
  region   = c("北","北","南","南","北","北","南","南"),
  revenue  = c(1200,850,2300,1800,950,3200,720,1500),
  units    = c(12, 8, 23, 18, 9, 32, 7, 15)
)

cat("=== 銷售資料 ===\\n")
print(sales)

# 篩選：收入 > 1000
cat("\\n收入 > 1000 的記錄:\\n")
print(sales[sales$revenue > 1000, ])

# sapply：計算每欄的平均（只針對數值欄）
cat("\\n數值欄平均:\\n")
print(sapply(sales[, c("revenue","units")], mean))

# tapply：依產品分組，計算平均收入
cat("\\n各產品平均收入:\\n")
print(tapply(sales$revenue, sales$product, mean))

# tapply：依地區分組，計算總收入
cat("\\n各地區總收入:\\n")
print(tapply(sales$revenue, sales$region, sum))`,
        exercise: {
          question: {
            "zh-TW": "用 tapply 計算每個產品在每個地區的平均收入（product × region 交叉表），並找出收入最高的組合。",
            en: "Use tapply to compute average revenue for each product × region combination, then find the highest-revenue combination.",
          },
          hint: {
            "zh-TW": "tapply(sales$revenue, list(sales$product, sales$region), mean) 可產生二維表",
            en: "tapply(sales$revenue, list(sales$product, sales$region), mean) produces a 2D table",
          },
          answer: `cross <- tapply(sales$revenue, list(sales$product, sales$region), mean)
cat("\\n產品 x 地區 平均收入:\\n")
print(cross)
idx <- which(cross == max(cross, na.rm=TRUE), arr.ind=TRUE)
cat(sprintf("最高: 產品%s x %s地區 = %.0f\\n",
    rownames(cross)[idx[1]], colnames(cross)[idx[2]], cross[idx]))`,
        },
      },
      {
        id: "data-visualization",
        title: { "zh-TW": "資料視覺化概念", en: "Data Visualization Concepts" },
        content: {
          "zh-TW": `## 資料視覺化

使用 R 的基礎繪圖（Base R）和文字方式呈現資料分布，以便在主控台環境中理解視覺化的核心概念：
- 直方圖概念（文字化）
- 盒鬚圖統計量
- 散佈圖數據解讀`,
          en: `## Data Visualization

Uses R base plotting concepts and text-based visualization to understand core visualization ideas in a console environment:
- Histogram concept (text-based)
- Box plot statistics
- Scatter plot data interpretation`,
        },
        defaultCode: `# 模擬資料
set.seed(42)
data <- round(rnorm(50, mean=75, sd=12))
data <- pmax(pmin(data, 100), 0)  # 限制在 0~100

cat("=== 文字直方圖 ===\\n")
breaks <- seq(0, 100, by=10)
counts <- hist(data, breaks=breaks, plot=FALSE)$counts
labels <- paste0(breaks[-length(breaks)], "-", breaks[-1])
for (i in seq_along(counts)) {
  bar <- paste(rep("█", counts[i]), collapse="")
  cat(sprintf("  %6s: %s (%d)\\n", labels[i], bar, counts[i]))
}

cat("\\n=== 盒鬚圖統計量 ===\\n")
q <- quantile(data, probs=c(0,0.25,0.5,0.75,1))
iqr <- IQR(data)
cat(sprintf("  最小值: %d\\n",  q[1]))
cat(sprintf("  Q1:     %.1f\\n", q[2]))
cat(sprintf("  中位數: %.1f\\n", q[3]))
cat(sprintf("  Q3:     %.1f\\n", q[4]))
cat(sprintf("  最大值: %d\\n",  q[5]))
cat(sprintf("  IQR:    %.1f\\n", iqr))

# 離群值（超出 Q1-1.5*IQR 或 Q3+1.5*IQR）
outliers <- data[data < q[2]-1.5*iqr | data > q[4]+1.5*iqr]
if (length(outliers) > 0) cat(sprintf("  離群值: %s\\n", paste(outliers, collapse=", ")))`,
        exercise: {
          question: {
            "zh-TW": "計算資料的**變異係數（CV = sd / mean × 100%）**，並說明它和標準差的差別（CV 是相對指標，不受量綱影響）。",
            en: "Calculate the **coefficient of variation (CV = sd / mean × 100%)** and explain how it differs from standard deviation (CV is a relative measure, unit-free).",
          },
          hint: {
            "zh-TW": "cv <- sd(data) / mean(data) * 100",
            en: "cv <- sd(data) / mean(data) * 100",
          },
          answer: `cv <- sd(data) / mean(data) * 100
cat(sprintf("標準差: %.2f\\n", sd(data)))
cat(sprintf("平均值: %.2f\\n", mean(data)))
cat(sprintf("變異係數(CV): %.2f%%\\n", cv))
cat("CV 越小表示資料越集中、穩定\\n")`,
        },
      },
    ],
  },
];

export default chapters;
