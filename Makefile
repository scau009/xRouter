DOCKER_COMPOSE = docker compose

.PHONY: help up down restart logs-db migrate migration-diff cache-clear \
        test cs-fix cs-check phpstan rector \
        frontend-install frontend-dev frontend-build frontend-lint frontend-typecheck

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# === Docker ===
up: ## Start database container
	$(DOCKER_COMPOSE) up -d

down: ## Stop all containers
	$(DOCKER_COMPOSE) down

restart: ## Restart all containers
	$(DOCKER_COMPOSE) restart

logs-db: ## Follow database logs
	$(DOCKER_COMPOSE) logs -f mysql

# === Symfony ===
migrate: ## Run database migrations
	cd backend && php bin/console doctrine:migrations:migrate --no-interaction

migration-diff: ## Generate a migration diff
	cd backend && php bin/console doctrine:migrations:diff

cache-clear: ## Clear Symfony cache
	cd backend && php bin/console cache:clear

# === Tests ===
test: ## Run all tests
	cd backend && vendor/bin/phpunit

# === Code Quality ===
cs-fix: ## Fix PHP code style
	cd backend && vendor/bin/php-cs-fixer fix

cs-check: ## Check PHP code style (dry-run)
	cd backend && vendor/bin/php-cs-fixer fix --dry-run --diff

phpstan: ## Run PHPStan analysis (auto cache:clear if needed)
	@if [ ! -f backend/var/cache/dev/App_KernelDevDebugContainer.xml ]; then \
		echo ">>> Warming up cache for PHPStan..."; \
		cd backend && php bin/console cache:clear --no-interaction --quiet; \
	fi
	cd backend && vendor/bin/phpstan analyse

rector: ## Run Rector (dry-run)
	cd backend && vendor/bin/rector process src --dry-run

rector-fix: ## Run Rector and apply changes
	cd backend && vendor/bin/rector process src

# === Frontend ===
frontend-install: ## Install frontend dependencies
	cd frontend && npm install

frontend-dev: ## Start Vite dev server (HMR)
	cd frontend && npm run dev

frontend-build: ## Build frontend for production
	cd frontend && npm run build

frontend-lint: ## Lint frontend
	cd frontend && npm run lint

frontend-typecheck: ## TypeScript type check
	cd frontend && npx tsc --noEmit
