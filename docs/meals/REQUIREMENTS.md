# Decision Layer Meal Planner — Build Plan

Updated: November 29, 2026  
Owners: Scott and Amy LeDuc  
Status: planning and integration research; no live deployment, messages, carts, or orders created.

## 1. Outcome and confirmed requirements

Create a private household experience on decision-layer.com that proposes weekly dinners, lets Amy select or reject options from a mobile link, produces a grocery list and matching cooking instructions, and supports grocery ordering where integrations permit.

Confirmed:
- Reuse suitable Decision Layer infrastructure and the existing domain.
- Deliver a menu deep link by email or text.
- Every dinner has a substantial main protein. Use beef, chicken, fish, or pork as the initial supported set; confirm other proteins before expanding it.
- Exclude mushrooms, including mushroom-containing sauces, stocks, seasonings, and suggested substitutions.
- Keep the dinner preparation/cooking session under 60 minutes. Prefer simple meals, approximately 20–30 minutes of active work and 30–45 minutes elapsed where feasible.
- Earlier preparation is acceptable when explicitly disclosed and notified in time.
- Vary the main protein on adjacent cooking nights and vary cuisine and format.
- Reuse ingredients within the week and usable inventory across weeks.
- Store recipes, meals cooked, and explicit preferences. Do not serve the same meal in consecutive weeks.
- Rejected options must lead to replacement choices, with an actionable fallback if the candidate pool is exhausted.
- Preferred store: Whole Foods Market, 143 Maple Ave E, Vienna, VA 22180.
- Supplementary store: Safeway, 3043 Nutley St, Fairfax, VA 22031.

Working assumptions, not confirmed:
- Five planned dinners per week, two adults, leftovers configured per meal.
- Email is the initial notification channel; SMS uses the same selection links when configured.
- Scott controls grocery checkout; Amy's selection link grants menu-selection rights only.
- Compare the total cost of online fulfillment with in-store shopping before choosing the weekly shopping mode.

Still needed before the first real menu/order: other allergies and dislikes, budget, desired leftover servings, normal dinner-ready time, planning/selection/shopping days, preferred notification channel, and grocery-account setup. Do not infer that missing allergy information means there are no allergies.

## 2. Existing infrastructure: findings and reuse plan

Inspected repository: https://github.com/leducse/scott-leduc-consulting

The current package.json confirms Next.js 16, React 19, TypeScript, and an AWS SES client dependency. proxy.ts contains routing for apps.decision-layer.com and an allowlist of app slugs. The README documents Amplify hosting, Route 53 DNS, Python Lambda/API Gateway, Bedrock AgentCore, SES, and CloudWatch.

These are repository/documentation findings, not a live AWS account inventory. Current service permissions, sender verification, SES sandbox status, production access, and runtime configuration still need verification.

Recommended application location: apps.decision-layer.com/meals, backed by /apps/meals in the existing Next.js app. This is a proposed route, not a deployed page.

| Capability | Proposed implementation |
| --- | --- |
| Menu selection and recipe views | Reuse the current Next.js/TypeScript frontend, mobile components, and hosting pipeline. |
| Household API | Add scoped meal-planning endpoints using the existing deployment conventions. |
| Persistent data | Add a dedicated DynamoDB table or equivalent existing suitable datastore; a meal database was not established by this inspection. |
| Menu generation | Reuse available Bedrock access after verifying model permissions; enforce rules outside the model. |
| Email | Reuse the SES integration after verifying sending permissions and the sender/recipient path. |
| Timed notifications | Add EventBridge Scheduler plus a small worker, or reuse an equivalent verified scheduler. |
| Grocery automation | Use a separate server-side adapter/worker for authenticated shopping sessions. Do not put retailer cookies in the browser app, repository, logs, or model prompts. |
| Observability | Reuse logging patterns; record operation IDs, outcomes, and recoverable failures without message-link tokens or shopping credentials. |

Private household records must be protected by server-side authorization. Hiding the page from navigation or adding noindex is not authorization. Send Amy a scoped, expiring, revocable selection link; exchange it for a session and remove the token from the address bar. Link previews and GET requests must never select meals, consume a one-time link, or place orders. Keep purchasing permissions separate from selection permissions.

Use one workflow coordinator with deterministic modules. Existing multi-agent branding does not require multiple agents for this project.

## 3. Weekly experience

1. Confirm nights available, servings, and uncertain pantry quantities.
2. Propose a recommended week with several alternatives. Each option shows protein, active time, dinner-session elapsed time, earlier-prep obligations, estimated cost, and ingredient overlap.
3. Send Amy the selection link. Controls: Choose, Not this week, Show other options, and Open recipe.
4. Preserve accepted meals and refill only the remaining slots.
5. Arrange the accepted meals to satisfy variety, freshness, availability, and cooking-time constraints. If choices cannot be scheduled together, explain the conflict and offer a replacement; do not silently drop a selection.
6. Freeze a versioned plan and recipe set. Generate quantities, grocery allocation, recipe cards, and preparation tasks from that same version.
7. Shop in-store or prepare a retailer basket, then complete checkout through the supported path.
8. Confirm actual groceries received, including substitutions and measured/package quantities.
9. Mark meals cooked, skipped, or moved. Collect a quick preference response and reconcile leftovers.
10. Use actual meal history and usable inventory in the next planning cycle.

A late menu change creates a new version. If groceries are already ordered, show the extra purchase/waste impact and obtain a decision before changing the existing order.

## 4. Deterministic preferences and repeat rules

Store feedback separately for Scott and Amy against a stable canonical meal ID. Recipe revisions and renamed copies retain that identity so a wording change cannot bypass a repeat exclusion.

| Action | Stored meaning | Planning effect |
| --- | --- | --- |
| Like | person preference = +1 | Rank eligible meals higher. |
| Neutral / unrated | person preference = 0 | Remain eligible without a preference boost. |
| Dislike / do not suggest | explicit person-level exclusion | Exclude from shared dinners until that person changes it. |
| Not this week | current planning-cycle rejection | Exclude for this cycle only; do not infer a permanent dislike. |
| Chosen | selected for a plan | Does not count as cooked or as a like. |
| Cooked | actual cooking event | Updates history and inventory when quantities are confirmed. |
| Skipped | meal was not made | Does not consume ingredients or create a cooked event. |

Recommended ranking after hard filters: sum of explicit likes, lower active work, useful confirmed ingredient carryover, fewer additional purchases, then a stable meal ID as the final tie-breaker. Either person's explicit dislike is a veto, not something the other's like can cancel. Store the reasons for a ranking so it is explainable.

Repeat rule:
- Use Monday–Sunday weeks in America/New_York.
- Exclude a canonical meal cooked in the immediately preceding week.
- A meal from two weeks earlier may return.
- An option merely shown or rejected last week is not automatically blocked this week.
- If last week's scheduled meal has an unknown outcome, conservatively hold it out until someone confirms it was skipped.
- Avoid duplicate canonical meals within the current week's plan.
- Reordering a meal or changing its serving count must not manufacture a new meal identity.
- Check adjacent-night protein variety across week boundaries when history is available.

## 5. Reject-all and unavailable-option behavior

The experience must never stop at an empty page.

1. Keep accepted meals and record the rejected IDs for this planning cycle.
2. Offer a fresh batch from the eligible recipe catalog, excluding previous rejects.
3. If necessary, ask for a quick direction such as preferred protein or cuisine and generate additional structured recipes.
4. Validate generated recipes against every hard rule before showing them.
5. If generation fails or yields no usable candidates, offer qualifying simple templates or previously liked meals that satisfy the repeat rules.
6. Provide a manual meal builder: choose a supported protein, preparation style, and sides.
7. If constraints truly leave no valid meal, show the reason and concrete edit/custom-entry choices. Do not fabricate an eligible choice, silently relax a restriction, or proceed to purchase with an incomplete plan.

A preference veto, mushroom exclusion, time bound, and repeat rule remain enforced during fallback. Soft preferences such as cuisine or optional pantry reuse can be broadened without relaxing hard requirements.

## 6. Cooking time and advance preparation

Every recipe records:
- active minutes across all preparation sessions;
- dinner-session elapsed minutes, which must be strictly below 60;
- earlier tasks with duration, lead time, dependencies, and whether required or optional;
- total elapsed time from the first required task to serving;
- required equipment and a simplicity indicator;
- food-storage and thawing instructions from appropriate sources.

Do not present a recipe as a 25-minute meal while concealing an earlier mandatory two-hour step.

Notification behavior:
- Show earlier-prep obligations while selecting the meal.
- Schedule reminders backward from the configured dinner-ready time.
- Send an evening-before notice when an overnight action is required, and a same-day due-time reminder when applicable.
- Include the action, quantities, expected active effort, deadline, and link to the relevant recipe step.
- Acknowledge Done, Snooze, or Cannot do this.
- When a required task is missed, offer a validated shortcut or a different eligible meal using available ingredients.
- Moving a meal cancels/replaces its pending notifications; it must not leave obsolete reminders behind.
- Deduplicate each notice by household, plan version, meal instance, preparation step, and notification type.
- Use America/New_York for user-facing timing and preserve timezone-aware schedule calculations.

Recipe-specific reminders belong in the application's scheduler. No live reminder schedule has been requested or created during planning.

## 7. Grocery and inventory contract

Recipe ingredients use normalized identities and compatible units; distinguish raw versus cooked quantities and product-specific conversion factors. Never silently convert incompatible counts, bunches, volumes, and weights.

Requirement = selected-recipe demand minus confirmed usable unreserved inventory, bounded at zero.

Choose package quantities that cover the remaining requirement. Keep recipe consumption, purchased package quantity, and projected excess separate.

Example:
- Two recipes need 900 g of chicken.
- Confirmed usable stock supplies 200 g.
- Net purchase requirement is 700 g.
- If the chosen SKU contains 500 g per pack, buy two packs.
- Projected post-meal excess is 300 g, subject to actual received and used quantities.

Maintain separate states for on-hand inventory, reservations, ordered items, received items, and projected leftovers. Inventory should track location, quantity/unit, confidence, acquisition/opening/cooking dates where relevant, and storage suitability. Do not carry an ingredient across weeks solely because an earlier shopping list contained it.

Store allocation:
- Prefer the specified Whole Foods for suitable available items.
- Use the specified Safeway for unavailable items or a deliberate beneficial substitution.
- Count the extra trip or second delivery's fees when evaluating a split basket.
- Verify the retailer session's store/fulfillment selection. An online delivery may be assigned differently from an in-store or pickup location; do not claim exact-store fulfillment without verification.
- Preserve items already in a user's cart that are unrelated to this plan.
- Read and reconcile cart quantities before retrying a failed addition.
- Unknown availability, price, package size, or ingredient content must be exposed for resolution.
- A substitution affecting mushrooms, the main protein, preferences, recipe timing, or quantity requires revalidation and recipe/list updates.

Food handling: the schedule should explicitly include freezing and thawing when needed. USDA generally recommends using refrigerated cooked leftovers within three to four days or freezing them; raw poultry has a shorter refrigerator window. Do not treat all carryover as shelf-stable.

## 8. Ordering connections: verified scope and limits

| Option | What research established | Fit for this app |
| --- | --- | --- |
| Community Whole Foods MCP | The repository implements authenticated Playwright product search, product details, cart viewing, adding, and removing items. Its published tool set has no checkout operation. It is not an official Amazon consumer API. | Best initial technical spike for Whole Foods cart preparation; reuse only after review and testing. |
| Custom Whole Foods browser adapter | A possible implementation path using the normal authenticated shopping flow. | Could add checkout later, but account login, store selection, discount application, quantity matching, substitutions, and order confirmation must be tested. |
| Instacart Developer Platform MCP | Official documentation exposes recipe-page and shopping-list-page creation, with developer API keys. Users follow the generated list into store/item selection and checkout. | Supported shoppable-list handoff, not evidence of an unattended purchasing API. |
| Instacart provisioned shopping MCP | Separate official documentation describes OAuth and says access provisioning requires an Instacart representative. | Investigate only if needed; tool availability, eligibility, checkout rights, and retailer coverage are not established for this household. |
| Safeway direct shopping | The specified Nutley St store advertises pickup and delivery. | Prefer a direct-store handoff or evaluate a separate browser adapter for exact-store control. No verified ready-to-use public Safeway ordering MCP was established in this research. |

Instacart's documented developer-platform FAQ says a link cannot currently force a specific merchant, and quantity matching is not guaranteed. That makes it a poor default for promising fulfillment from precisely the Nutley St Safeway. Verify retailer/location and actual cart quantities if used.

Whole Foods employee discount: Amazon's current published benefit states 20% in-store and 10% for eligible online purchases. Confirm the actual account discount and pickup treatment at checkout. Do not assume the employee discount transfers to third-party marketplaces.

The inspected community Whole Foods code also has login detection that assumes success when it cannot determine the state. Replace that with a verified-session requirement before relying on it for mutations. Review cart operations for repeat safety and exclude its whole-cart clearing function from routine meal planning.

Initial purchasing experience: prepare and reconcile the basket, display total/discount/fees and the fulfillment slot, then hand off for checkout or use a specifically authorized one-time order action. A later automatic-order policy must define budget, stores, allowed substitutions, fulfillment preferences, and exception behavior. An uncertain checkout result requires order-history reconciliation before retry; no blind repeat order.

The shopping worker may need a durable authenticated browser session. A Mac-based prototype depends on the Mac being available; hosted unattended execution requires an appropriate worker and protected session storage. Reusing the website does not automatically supply retailer authentication.

## 9. Minimal data and operations

Core records:
- household settings and member roles;
- canonical meals and immutable recipe revisions;
- per-person explicit preferences;
- weekly plan and versioned meal instances;
- current-cycle rejections;
- actual cook/skip/rating events;
- inventory lots, reservations, and reconciliation events;
- grocery requirements, store allocation, product matches, and cart snapshots;
- purchase attempts and verified order receipts/statuses;
- preparation tasks and notification delivery records.

Core operations:
- propose_week
- choose_meal / reject_meal / replace_options
- set_preference
- finalize_plan
- build_grocery_requirements
- prepare_cart / reconcile_cart / get_order_status
- record_received_items
- record_cooked_or_skipped
- schedule_or_replace_prep_notifications

LLM output must be schema-validated. Deterministic code owns filtering, recurrence, quantities, preference semantics, inventory updates, shopping permissions, and retries.

## 10. Build sequence and acceptance checks

1. Reuse audit and grocery spike: confirm the existing app routing, email path, and data-store choice. Test search/product matching for representative produce, packaged goods, and meat in the right Whole Foods session. Do not place a test order.
2. Planner MVP: private mobile selection page, durable recipe catalog, explicit ratings, repeat filtering, replace-all behavior, and consolidated in-store lists.
3. Cooking workflow: versioned recipe cards, earlier-prep tasks, notifications, cooked/skipped logging, and carryover reconciliation.
4. Assisted ordering: basket creation and comparison, exact product/quantity review, store selection verification, checkout handoff, and receipts.
5. Optional automatic purchasing: only after end-to-end behavior and the user's standing order policy are defined and tested.

Key acceptance checks:
- Every displayed dinner has a supported main protein; mushroom ingredients and mushroom-containing substitutions are rejected.
- A dinner-session estimate of exactly 60 minutes is excluded.
- A meal cooked last week cannot reappear through a renamed recipe revision; a skipped meal remains eligible.
- One person's dislike excludes the shared meal; Not this week does not change permanent preference.
- Rejecting every option yields a new valid batch or an explicit usable fallback; accepted meals remain selected.
- Monday chicken does not lead to Tuesday chicken unless the household explicitly changes the rule.
- The 900 g / 200 g / 500 g fixture yields two purchased packs and 300 g projected excess.
- Uncertain pantry stock is not automatically subtracted; cart additions are not on-hand inventory.
- Changing a meal updates groceries and cancels obsolete preparation reminders.
- The recipe used for shopping matches the recipe shown for cooking.
- Retried messages/cart operations do not duplicate effects; uncertain order completion never triggers a blind retry.
- A selection link grants no purchase access, cannot expose another household, and link preview requests have no side effects.
- Out-of-stock replacements and multi-store baskets preserve protein, mushroom, quantity, budget, and store constraints.

## 11. Coding-assistant brief

Extend the existing Decision Layer application with a private household meal planner at a proposed /apps/meals route, following the repository's current conventions. Begin with durable recipes, per-member explicit ratings, weekly selection, deterministic constraints, replacement options, and an in-store shopping list. Enforce the protein requirement, mushroom exclusion, under-60-minute dinner session, no consecutive-week meal repeats, and adjacent-night protein variety. Distinguish temporary rejection from permanent dislike and scheduled meals from actual cooking. Build quantities and recipe cards from the same immutable recipe revision. Add preparation tasks and deduplicated reminders with timezone-aware deadlines. Preserve existing site behavior and introduce a retailer adapter boundary with a fake implementation for tests. Investigate the community Whole Foods adapter separately; do not assume checkout, discounts, or exact-store selection work until verified. Complete the acceptance checks before enabling real cart mutations or orders.

## Sources checked

- Existing repository: https://github.com/leducse/scott-leduc-consulting
- Current application routing: https://github.com/leducse/scott-leduc-consulting/blob/main/proxy.ts
- Whole Foods Vienna: https://www.wholefoodsmarket.com/stores/vienna
- Safeway Nutley St: https://local.safeway.com/safeway/va/fairfax/3043-nutley-st/grocery-delivery-pickup.html
- Amazon employee grocery benefit: https://www.aboutamazon.com/news/workplace/amazon-us-employee-grocery-discount
- Community Whole Foods MCP: https://github.com/benjiebob/whole-foods-mcp
- Community adapter source reviewed: https://github.com/benjiebob/whole-foods-mcp/blob/master/server.py
- Instacart developer MCP: https://docs.instacart.com/developer_platform_api/guide/tutorials/mcp/
- Instacart shopping-list workflow: https://docs.instacart.com/developer_platform_api/guide/concepts/shopping_list/
- Instacart developer FAQ: https://docs.instacart.com/developer_platform_api/faq
- Instacart provisioned shopping MCP: https://docs.instacart.com/mcp_servers/get-started/use-instacarts-mcp-server
- Food storage guidance: https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts

