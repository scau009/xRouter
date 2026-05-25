# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

xRouter is a cross-border DTC logistics operations platform — helps ops teams manage packages, track shipments, detect anomalies, validate weights, and analyze delivery timeliness.

**Current state:** Early Phase 1. Symfony skeleton and Docker Compose are set up; domain code and frontend features are yet to be implemented.

---

## 快速开始

```bash
# 1. 启动基础设施（MySQL）
cd backend && docker compose up -d

# 2. 安装依赖
composer install
cd ../frontend && npm install && cd ..

# 3. 初始化数据库
cd backend
cp .env.dev .env.local   # 确保 APP_SECRET 已配置
php bin/console doctrine:migrations:migrate

# 4. 启动开发服务（开两个终端）
# 终端 A: API
cd backend && php -S 127.0.0.1:8000 -t public/

# 终端 B: 前端
cd frontend && npm run dev
```

---

## 常用命令

### Backend

| 用途 | 命令 |
|------|------|
| 运行测试 | `cd backend && vendor/bin/phpunit` |
| 代码规范检查 | `vendor/bin/php-cs-fixer fix --dry-run` |
| 静态分析 | `vendor/bin/phpstan analyse` |
| 自动修复格式 | `vendor/bin/php-cs-fixer fix` |
| 生成 migration | `php bin/console doctrine:migrations:diff` |
| 执行 migration | `php bin/console doctrine:migrations:migrate` |

### Frontend

| 用途 | 命令 |
|------|------|
| 启动开发服务器 | `cd frontend && npm run dev` |
| 构建 | `npm run build` |
| 代码检查 | `npm run lint` |

### Docker

| 用途 | 命令 |
|------|------|
| 启动服务 | `docker compose up -d` |
| 查看日志 | `docker compose logs -f mysql` |
| 停止服务 | `docker compose down` |

---

## 架构

### 分层

每个业务模块（Bounded Context）内部严格分 4 层，依赖方向由外向内：

```
backend/src/<Module>/
├── Domain/         ← 核心业务逻辑（不依赖任何框架）
├── Application/    ← 用例编排（Command/Query + Handler）
├── Infrastructure/ ← DB 实现、外部 API 适配
└── Presentation/   ← Controller / Console 命令
```

**关键约束：**
- Repository **接口**定义在 Domain，**实现**在 Infrastructure
- CQS：写操作走 Symfony Messenger Command Bus，读操作直连 Query Handler
- Controller 只做参数校验 + 分发，不含业务逻辑
- DTO 是跨层通信的唯一载体，Domain Entity 不暴露到 Controller
- 禁止跨层调用（如 Controller 不允许直接调 Repository）

**PHPStan 自动检测的架构规则（level 9，pre-push 阻断）：**
1. Domain 层不能引用 Symfony、Doctrine（ORM\Mapping 除外）、Infrastructure 或 Presentation 的类
2. Controller 中禁止 `use` 任何 `*RepositoryInterface`（应通过 Command/Query 间接访问）
3. 每个 `*Command` 类必须有对应的 `*CommandHandler` 类（确保 CQS 不被绕过）

### Phase 1 的 5 个模块

| 模块 | 职责 |
|------|------|
| PackageManagement | 单号导入、包裹生命周期管理 |
| TrackingSync | 轨迹同步（对接物流商 API） |
| AnomalyDetection | 异常识别（丢件/超时/无法投递） |
| WeightValidation | 重量偏差校验 |
| TimelinessAnalysis | 时效分析报表 |

### 共享代码

```
backend/src/Shared/          ← 跨模块公共层
  Domain/                      值对象、枚举、领域事件、异常
  Infrastructure/              Doctrine 辅助、参数解析器
  Presentation/                API 响应封装、异常处理

backend/src/Infrastructure/  ← 全局基础设施
  Cache/                       缓存服务
  Queue/                       Messenger 适配
  Monitoring/                  监控埋点
```

---

## 约束工程（自动化检查）

代码提交和推送时会自动执行质量检查，确保一致性。

### 实时自动格式化（Claude Code Hooks）

Claude Code **每次写/改完文件后**自动运行，无需开发者介入：

```
PHP 文件  → php-cs-fixer fix --quiet    ← 自动修复代码风格
TS/JS 等 → prettier --write              ← 自动格式化
```

配置在 `.claude/settings.json` 的 `hooks.PostToolUse` 中。

### 提交前（pre-commit hook）

写入变更时自动修复格式问题，不做阻断：

```
Backend:  php-cs-fixer fix --quiet          ← 自动修复 PHP 代码风格
Frontend: lint-staged                        ← ESLint + Prettier（仅已暂存文件）
```

### 提交信息检查（commit-msg hook）

```
commitlint --edit                           ← 校验 Conventional Commits 格式
```

### 推送前（pre-push hook）

阻断式检查，失败则阻止推送：

```
Backend:  phpstan analyse --level=9          ← 完整静态分析（含 3 条架构规则）
Frontend: tsc --noEmit                       ← TypeScript 类型检查
```

### CI（GitHub Actions）

每次 push / PR 触发，完整流水线：

| 阶段 | Backend | Frontend |
|------|---------|----------|
| Lint | PHP-CS-Fixer dry-run | ESLint |
| Security audit | `composer audit` | `npm audit --audit-level=high` |
| Static analysis | PHPStan level 9 | TypeScript `--noEmit` |
| Test | PHPUnit | Vitest |
| Build | — | Vite build |

### Makefile

根目录 `Makefile` 封装了所有常用操作，避免记命令：

```bash
make up              # 启动 MySQL
make test            # 运行 PHPUnit
make cs-check        # PHP-CS-Fixer 检查
make cs-fix          # 自动修复 PHP 代码风格
make phpstan         # PHPStan 静态分析
make rector          # Rector dry-run
make rector-fix      # Rector 自动修复
make migrate         # 执行 migration
make frontend-lint   # 前端 ESLint
make frontend-typecheck  # TypeScript 检查
```

### Commit Message 规范

提交信息遵循 Conventional Commits 格式，由 `commitlint` 自动检查：

```
<type>: <简短描述>

<可选详细说明>
```

type 取值：`feat` `fix` `chore` `refactor` `test` `docs` `style` `perf` `ci`

```
feat: 添加包裹导入功能
fix: 修复重量偏差计算超出边界
chore: 升级 PHPStan 到 2.1
```

### 注意

- 项目尚未初始化 git 仓库，首次提交前需执行 `git init`
- `make phpstan` 会自动检查缓存状态，首次运行时先 warmup 再分析
- 如果 composer 依赖变更后未更新 `composer.lock`，`composer audit` 可能报错

---

## AI 编码工作流

### 原则：先拆解，再执行

任何跨多文件、多层（Domain/Application/Infrastructure）的任务，必须先拆解为任务清单再动手。每步必须有明确的 **完成条件（Done Criteria）**。

### 功能实现流程

```
Step 0: 拆解任务
  → 用 TaskCreate 创建任务清单，每步写清楚完成条件
  → 涉及 API 的必须先过 API 设计流程

Step 1: 理解需求
  → 列出验收条件（AC）

Step 2: 编写测试用例
  → 覆盖：正常路径 / 边界值 / 异常场景

Step 3: ⏸ 暂停，展示测试用例给用户确认
  → 用 AskUserQuestion 评审：
    - 用例是否覆盖了业务需求？
    - 是否有遗漏的边界或异常场景？

Step 4: 用户确认后，实现代码
  → 只写足够让测试通过的代码，不超前设计

Step 5: 运行测试验证
  → vendor/bin/phpunit 确保全部通过

Step 6: 提交前检查
  → make cs-check && make phpstan

Step 7: 标记任务完成
  → 用 TaskUpdate 标记完成，确认下一个待办任务
```

### API 设计流程

新增或修改 API 时，先定接口契约，后写代码：

```
Step 1: 定义 API 契约
  → 明确：方法 / 路径 / 请求参数 / 响应结构 / 状态码 / 错误格式

Step 2: ⏸ 暂停，展示给用户确认
  → 用 AskUserQuestion 展示完整契约：
    方法  GET    /api/v1/packages?page=1&limit=20
    响应  200    { success, data: PackageDTO[], meta: { page, limit, total } }
    错误  400    { success: false, error: { code: "VALIDATION_ERROR", message } }
    错误  404    { success: false, error: { code: "NOT_FOUND", message } }

Step 3: 用户确认后，实现 Controller + Query/Command

Step 4: 实现集成测试

Step 5: 运行测试验证

Step 6: 标记任务完成
```

**API 响应格式标准：**
- 成功响应使用 `ApiResponse::ok()` / `::paginated()` / `::created()` / `::deleted()`
- 错误响应使用 `ApiExceptionHandler` 统一处理，不直接在 Controller 中拼装
- 分页参数统一：`page`（从 1 开始）、`limit`（默认 20，最大 100）
- 输入验证在 DTO 上通过 Symfony Validator 注解声明，不在 Controller 中手写

每次展示给用户的测试清单应包含：

- 测了哪些业务规则（对应哪个 AC）
- 覆盖了哪些边界值（空值、最大值、异常值）
- 覆盖了哪些异常场景（验证失败、依赖超时、数据不存在）

不允许出现：
- `$this->assertTrue(true)` 占位测试
- 只测快乐路径不测异常
- 测试用数据与业务含义无关

### PHP

| 类别 | 约定 | 示例 |
|------|------|------|
| 类名 | PascalCase | `ImportPackagesCommand` |
| 方法名 | camelCase | `execute()` |
| 属性 | camelCase | `$trackingNumber` |
| 文件 | 与类名一致 | `ImportPackagesCommand.php` |
| 目录 | PascalCase | `PackageManagement/` |

Namespace 格式：`App\{Module}\{Layer}\{SubDir}`，例如：
- `App\PackageManagement\Application\Command\ImportPackages\ImportPackagesCommand`
- `App\PackageManagement\Domain\Repository\PackageRepositoryInterface`
- `App\PackageManagement\Infrastructure\Persistence\Doctrine\PackageRepository`

Interface 后缀为 `Interface`（如 `PackageRepositoryInterface`），实现类不额外加后缀。

### Database

- 表名：snake_case、复数（`packages`, `tracking_events`, `anomalies`）
- 主键：使用 UUIDv7（通过 Symfony Uid 组件），列名 `id`
- 列名：snake_case（`tracking_number`, `carrier_code`）
- Migration：由 `doctrine:migrations:diff` 自动生成

### Command / Query 模式

```
Application/
├── Command/
│   ├── ImportPackages/
│   │   ├── ImportPackagesCommand.php   # 输入数据（属性 + getters）
│   │   └── ImportPackagesHandler.php   # __invoke(ImportPackagesCommand)
│   └── DeletePackage/
│       ├── DeletePackageCommand.php
│       └── DeletePackageHandler.php
├── Query/
│   ├── GetPackageList/
│   │   ├── GetPackageListQuery.php
│   │   └── GetPackageListHandler.php
│   └── GetPackageDetail/
│       ├── GetPackageDetailQuery.php
│       └── GetPackageDetailHandler.php
├── DTO/
│   ├── PackageDTO.php
│   └── PackageListDTO.php
└── Mapper/
    └── PackageMapper.php   # Entity <=> DTO 转换
```

---

## Entity 与 ORM 约定

- 使用 PHP 8 attribute 映射（`#[Entity]`, `#[Column]`），不用 YAML/XML
- Entity 继承 `{Module}\Domain\Entity` namespace，Repository interface 在 `{Module}\Domain\Repository`
- 实现使用 `Shared\Infrastructure\DoctrineEntityIdTrait` 统一处理 UUID ID
- 值对象用 PHP 8.1 `BackedEnum`（如 `PackageStatus`, `AnomalyType`）
- Doctrine mapping 通过 attribute 在 Entity 类上直接声明

## 测试约定

- 测试目录 `backend/tests/` 镜像 `backend/src/` 结构
- 单元测试不加 `@group`，集成测试加 `@group integration`
- 数据库测试使用 Doctrine 事务回滚（不写真实数据）

## 安全注意

- `.env.local`、`.env.prod` 等环境特定文件不要提交到 git
- 开发环境从 `.env.dev` 复制 `APP_SECRET`，不要使用 `.env` 中的空值
- Controller 必须通过 Symfony Validator 校验输入（DTO 上声明约束注解）

## 技术栈

- **后端:** PHP 8.2+ / Symfony 7.2 / Doctrine ORM 3 / MySQL 8.0
- **前端:** React 19 / TypeScript / Vite
- **消息:** Symfony Messenger（Phase 1 用 sync transport，Command 同步执行）
- **基础设施:** Docker Compose、Redis（cache + lock）
