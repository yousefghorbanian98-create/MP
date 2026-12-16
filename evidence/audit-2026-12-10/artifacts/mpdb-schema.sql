CREATE TABLE feature_flags (
	id INTEGER NOT NULL, 
	"key" VARCHAR(60) NOT NULL, 
	enabled BOOLEAN NOT NULL, 
	description VARCHAR(200) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE ("key")
)
CREATE INDEX ix_feature_flags_created_at ON feature_flags (created_at)
CREATE TABLE campaigns (
	id INTEGER NOT NULL, 
	title VARCHAR(120) NOT NULL, 
	discount_pct INTEGER NOT NULL, 
	starts_at DATETIME NOT NULL, 
	ends_at DATETIME NOT NULL, 
	target_group TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_campaigns_branch_id ON campaigns (branch_id)
CREATE INDEX ix_campaigns_created_at ON campaigns (created_at)
CREATE INDEX ix_campaigns_ends_at ON campaigns (ends_at)
CREATE TABLE norm_entries (
	id INTEGER NOT NULL, 
	test_key VARCHAR(40) NOT NULL, 
	name_fa VARCHAR(120) NOT NULL, 
	unit VARCHAR(20) NOT NULL, 
	method VARCHAR(20) NOT NULL, 
	sex VARCHAR(10) NOT NULL, 
	age_min INTEGER NOT NULL, 
	age_max INTEGER NOT NULL, 
	percentiles TEXT NOT NULL, 
	bands TEXT NOT NULL, 
	direction VARCHAR(20) NOT NULL, 
	sdc FLOAT, 
	sdc_note VARCHAR(200) NOT NULL, 
	source VARCHAR(300) NOT NULL, 
	source_version VARCHAR(60) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	CONSTRAINT uq_norm_test_sex_age UNIQUE (test_key, sex, age_min, age_max)
)
CREATE INDEX ix_norm_entries_created_at ON norm_entries (created_at)
CREATE INDEX ix_norm_entries_test_key ON norm_entries (test_key)
CREATE TABLE users (
	id INTEGER NOT NULL, 
	phone VARCHAR(15) NOT NULL, 
	full_name VARCHAR(120) NOT NULL, 
	role VARCHAR(20) NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	auth_version INTEGER DEFAULT '0' NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_users_created_at ON users (created_at)
CREATE UNIQUE INDEX ix_users_phone ON users (phone)
CREATE TABLE otp_codes (
	id INTEGER NOT NULL, 
	phone VARCHAR(15) NOT NULL, 
	code_hash VARCHAR(128) NOT NULL, 
	expires_at DATETIME NOT NULL, 
	attempts INTEGER NOT NULL, 
	used BOOLEAN NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_otp_codes_phone ON otp_codes (phone)
CREATE TABLE exercises (
	id INTEGER NOT NULL, 
	external_id VARCHAR(40) NOT NULL, 
	name_fa VARCHAR(120) NOT NULL, 
	name_en VARCHAR(120) NOT NULL, 
	muscle_group VARCHAR(40) NOT NULL, 
	equipment VARCHAR(40) NOT NULL, 
	difficulty VARCHAR(20) NOT NULL, 
	contraindications TEXT NOT NULL, 
	video_url VARCHAR(300) NOT NULL, 
	instructions_fa TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_exercises_created_at ON exercises (created_at)
CREATE INDEX ix_exercises_name_fa ON exercises (name_fa)
CREATE INDEX ix_exercises_muscle_group ON exercises (muscle_group)
CREATE INDEX ix_exercises_external_id ON exercises (external_id)
CREATE TABLE catalog_sources (
	id INTEGER NOT NULL, 
	name VARCHAR(80) NOT NULL, 
	upstream_url VARCHAR(300) NOT NULL, 
	upstream_commit VARCHAR(40) NOT NULL, 
	license VARCHAR(40) NOT NULL, 
	digest VARCHAR(64) NOT NULL, 
	exercise_count INTEGER NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE (name)
)
CREATE INDEX ix_catalog_sources_created_at ON catalog_sources (created_at)
CREATE TABLE catalog_exercises (
	id INTEGER NOT NULL, 
	source_id INTEGER NOT NULL, 
	external_id VARCHAR(60) NOT NULL, 
	name VARCHAR(160) NOT NULL, 
	category VARCHAR(40) NOT NULL, 
	level VARCHAR(20) NOT NULL, 
	force VARCHAR(20) NOT NULL, 
	mechanic VARCHAR(20) NOT NULL, 
	equipment VARCHAR(40) NOT NULL, 
	primary_muscles TEXT NOT NULL, 
	secondary_muscles TEXT NOT NULL, 
	instructions TEXT NOT NULL, 
	image_refs TEXT NOT NULL, 
	axis_coverage TEXT NOT NULL, 
	intensity_band VARCHAR(20) NOT NULL, 
	progression_key VARCHAR(60) NOT NULL, 
	name_fa VARCHAR(160) NOT NULL, 
	review_status VARCHAR(16) NOT NULL, 
	review_meta TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_catalog_exercises_created_at ON catalog_exercises (created_at)
CREATE INDEX ix_catalog_exercises_source_id ON catalog_exercises (source_id)
CREATE INDEX ix_catalog_exercises_name ON catalog_exercises (name)
CREATE INDEX ix_catalog_exercises_external_id ON catalog_exercises (external_id)
CREATE TABLE progression_ladders (
	id INTEGER NOT NULL, 
	"key" VARCHAR(60) NOT NULL, 
	name_fa VARCHAR(120) NOT NULL, 
	axis_focus TEXT NOT NULL, 
	note TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE ("key")
)
CREATE INDEX ix_progression_ladders_created_at ON progression_ladders (created_at)
CREATE TABLE progression_steps (
	id INTEGER NOT NULL, 
	ladder_key VARCHAR(60) NOT NULL, 
	step_no INTEGER NOT NULL, 
	catalog_external_id VARCHAR(60) NOT NULL, 
	name_fa VARCHAR(120) NOT NULL, 
	note TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_progression_steps_ladder_key ON progression_steps (ladder_key)
CREATE INDEX ix_progression_steps_created_at ON progression_steps (created_at)
CREATE INDEX ix_progression_steps_catalog_external_id ON progression_steps (catalog_external_id)
CREATE TABLE food_items (
	id INTEGER NOT NULL, 
	external_id VARCHAR(40) NOT NULL, 
	name_fa VARCHAR(120) NOT NULL, 
	name_en VARCHAR(120) NOT NULL, 
	kcal_per_100g INTEGER NOT NULL, 
	protein_g_per_100g DOUBLE NOT NULL, 
	carbs_g_per_100g DOUBLE NOT NULL, 
	fat_g_per_100g DOUBLE NOT NULL, 
	category VARCHAR(40) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE INDEX ix_food_items_created_at ON food_items (created_at)
CREATE INDEX ix_food_items_external_id ON food_items (external_id)
CREATE INDEX ix_food_items_name_fa ON food_items (name_fa)
CREATE TABLE product_categories (
	id INTEGER NOT NULL, 
	slug VARCHAR(40) NOT NULL, 
	title VARCHAR(80) NOT NULL, 
	kind VARCHAR(20) NOT NULL, 
	sort_order INTEGER NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id)
)
CREATE UNIQUE INDEX ix_product_categories_slug ON product_categories (slug)
CREATE INDEX ix_product_categories_created_at ON product_categories (created_at)
CREATE TABLE audit_logs (
	id INTEGER NOT NULL, 
	actor_user_id INTEGER, 
	action VARCHAR(60) NOT NULL, 
	entity_type VARCHAR(40) NOT NULL, 
	entity_id INTEGER, 
	detail TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(actor_user_id) REFERENCES users (id)
)
CREATE INDEX ix_audit_logs_action ON audit_logs (action)
CREATE INDEX ix_audit_logs_actor_user_id ON audit_logs (actor_user_id)
CREATE INDEX ix_audit_logs_created_at ON audit_logs (created_at)
CREATE TABLE phone_change_challenges (
	challenge_id VARCHAR(64) NOT NULL, 
	user_id INTEGER NOT NULL, 
	old_phone VARCHAR(15) NOT NULL, 
	new_phone VARCHAR(15) NOT NULL, 
	old_code_hash VARCHAR(128) NOT NULL, 
	new_code_hash VARCHAR(128), 
	old_attempts INTEGER NOT NULL, 
	new_attempts INTEGER NOT NULL, 
	expires_at DATETIME NOT NULL, 
	old_verified_at DATETIME, 
	completed_at DATETIME, 
	invalidated_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (challenge_id), 
	CONSTRAINT ck_phone_change_challenges_old_attempts_nonnegative CHECK (old_attempts >= 0), 
	CONSTRAINT ck_phone_change_challenges_new_attempts_nonnegative CHECK (new_attempts >= 0), 
	FOREIGN KEY(user_id) REFERENCES users (id) ON DELETE CASCADE
)
CREATE INDEX ix_phone_change_challenges_expires_at ON phone_change_challenges (expires_at)
CREATE INDEX ix_phone_change_challenges_user_id ON phone_change_challenges (user_id)
CREATE TABLE refresh_tokens (
	id INTEGER NOT NULL, 
	user_id INTEGER NOT NULL, 
	token_hash VARCHAR(128) NOT NULL, 
	device_info VARCHAR(200) NOT NULL, 
	expires_at DATETIME NOT NULL, 
	revoked_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(user_id) REFERENCES users (id) ON DELETE CASCADE, 
	UNIQUE (token_hash)
)
CREATE INDEX ix_refresh_tokens_user_id ON refresh_tokens (user_id)
CREATE TABLE gym_classes (
	id INTEGER NOT NULL, 
	name VARCHAR(120) NOT NULL, 
	coach_id INTEGER, 
	capacity INTEGER NOT NULL, 
	schedule_text VARCHAR(200) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(coach_id) REFERENCES users (id)
)
CREATE INDEX ix_gym_classes_branch_id ON gym_classes (branch_id)
CREATE INDEX ix_gym_classes_created_at ON gym_classes (created_at)
CREATE TABLE members (
	id INTEGER NOT NULL, 
	user_id INTEGER NOT NULL, 
	birth_date DATE, 
	gender VARCHAR(10) NOT NULL, 
	height_cm INTEGER, 
	goal VARCHAR(30) NOT NULL, 
	constraints TEXT NOT NULL, 
	emergency_contact VARCHAR(120) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE (user_id), 
	FOREIGN KEY(user_id) REFERENCES users (id) ON DELETE CASCADE
)
CREATE INDEX ix_members_branch_id ON members (branch_id)
CREATE INDEX ix_members_created_at ON members (created_at)
CREATE TABLE products (
	id INTEGER NOT NULL, 
	category_id INTEGER NOT NULL, 
	sku VARCHAR(40) NOT NULL, 
	title VARCHAR(120) NOT NULL, 
	subtitle VARCHAR(160) NOT NULL, 
	description TEXT NOT NULL, 
	price_rial INTEGER NOT NULL, 
	compare_at_rial INTEGER, 
	image_url VARCHAR(300) NOT NULL, 
	gallery_json TEXT NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	stock_qty INTEGER NOT NULL, 
	created_by INTEGER, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(category_id) REFERENCES product_categories (id) ON DELETE RESTRICT, 
	FOREIGN KEY(created_by) REFERENCES users (id)
)
CREATE INDEX ix_products_category_id ON products (category_id)
CREATE INDEX ix_products_created_at ON products (created_at)
CREATE INDEX ix_products_branch_id ON products (branch_id)
CREATE UNIQUE INDEX ix_products_sku ON products (sku)
CREATE TABLE payment_gateway_configs (
	id INTEGER NOT NULL, 
	kind VARCHAR(20) NOT NULL, 
	title VARCHAR(80) NOT NULL, 
	is_enabled BOOLEAN NOT NULL, 
	card_number VARCHAR(30) NOT NULL, 
	card_holder VARCHAR(80) NOT NULL, 
	bank_name VARCHAR(60) NOT NULL, 
	public_key VARCHAR(120) NOT NULL, 
	secret_key VARCHAR(200) NOT NULL, 
	instructions TEXT NOT NULL, 
	updated_by INTEGER, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(updated_by) REFERENCES users (id)
)
CREATE INDEX ix_payment_gateway_configs_created_at ON payment_gateway_configs (created_at)
CREATE INDEX ix_payment_gateway_configs_kind ON payment_gateway_configs (kind)
CREATE TABLE change_requests (
	id INTEGER NOT NULL, 
	kind VARCHAR(30) NOT NULL, 
	payload_json TEXT NOT NULL, 
	requested_by INTEGER NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	reviewed_by INTEGER, 
	reviewed_at DATETIME, 
	review_note VARCHAR(200) NOT NULL, 
	result_json TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(requested_by) REFERENCES users (id), 
	FOREIGN KEY(reviewed_by) REFERENCES users (id)
)
CREATE INDEX ix_change_requests_kind ON change_requests (kind)
CREATE INDEX ix_change_requests_requested_by ON change_requests (requested_by)
CREATE INDEX ix_change_requests_status ON change_requests (status)
CREATE INDEX ix_change_requests_created_at ON change_requests (created_at)
CREATE TABLE price_book (
	id INTEGER NOT NULL, 
	category VARCHAR(20) NOT NULL, 
	code VARCHAR(40) NOT NULL, 
	title VARCHAR(120) NOT NULL, 
	price_rial INTEGER NOT NULL, 
	duration_days INTEGER, 
	gender VARCHAR(10) NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	effective_from DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_by INTEGER, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(updated_by) REFERENCES users (id)
)
CREATE INDEX ix_price_book_category ON price_book (category)
CREATE INDEX ix_price_book_created_at ON price_book (created_at)
CREATE INDEX ix_price_book_code ON price_book (code)
CREATE TABLE offers (
	id INTEGER NOT NULL, 
	campaign_id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	applied_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	used BOOLEAN NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(campaign_id) REFERENCES campaigns (id) ON DELETE CASCADE, 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_offers_member_id ON offers (member_id)
CREATE INDEX ix_offers_branch_id ON offers (branch_id)
CREATE INDEX ix_offers_campaign_id ON offers (campaign_id)
CREATE TABLE assessments (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	coach_id INTEGER, 
	total_score INTEGER NOT NULL, 
	flags TEXT NOT NULL, 
	notes TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id)
)
CREATE INDEX ix_assessments_branch_id ON assessments (branch_id)
CREATE INDEX ix_assessments_created_at ON assessments (created_at)
CREATE INDEX ix_assessments_member_id ON assessments (member_id)
CREATE TABLE jackson_pollock_measurements (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	measured_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	age INTEGER NOT NULL, 
	gender VARCHAR(10) NOT NULL, 
	skinfolds_mm TEXT NOT NULL, 
	body_fat_pct DOUBLE, 
	equation_version VARCHAR(64) NOT NULL, 
	quality VARCHAR(32), 
	method VARCHAR(64), 
	measured_by INTEGER, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(measured_by) REFERENCES users (id)
)
CREATE INDEX ix_jackson_pollock_measurements_measured_at ON jackson_pollock_measurements (measured_at)
CREATE INDEX ix_jackson_pollock_measurements_branch_id ON jackson_pollock_measurements (branch_id)
CREATE INDEX ix_jackson_pollock_measurements_member_id ON jackson_pollock_measurements (member_id)
CREATE TABLE axis_assessments (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	coach_id INTEGER, 
	status VARCHAR(16) NOT NULL, 
	notes TEXT NOT NULL, 
	meta TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id)
)
CREATE INDEX ix_axis_assessments_created_at ON axis_assessments (created_at)
CREATE INDEX ix_axis_assessments_member_id ON axis_assessments (member_id)
CREATE INDEX ix_axis_assessments_branch_id ON axis_assessments (branch_id)
CREATE TABLE conversations (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	coach_id INTEGER NOT NULL, 
	subject VARCHAR(120) NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	last_message_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id) ON DELETE RESTRICT
)
CREATE INDEX ix_conversations_created_at ON conversations (created_at)
CREATE INDEX ix_conversations_branch_id ON conversations (branch_id)
CREATE INDEX ix_conversations_member_id ON conversations (member_id)
CREATE INDEX ix_conversations_status ON conversations (status)
CREATE INDEX ix_conversations_last_message_at ON conversations (last_message_at)
CREATE INDEX ix_conversations_coach_id ON conversations (coach_id)
CREATE TABLE class_bookings (
	id INTEGER NOT NULL, 
	class_id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	CONSTRAINT uq_class_member UNIQUE (class_id, member_id), 
	FOREIGN KEY(class_id) REFERENCES gym_classes (id) ON DELETE CASCADE, 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_class_bookings_member_id ON class_bookings (member_id)
CREATE INDEX ix_class_bookings_created_at ON class_bookings (created_at)
CREATE INDEX ix_class_bookings_class_id ON class_bookings (class_id)
CREATE INDEX ix_class_bookings_branch_id ON class_bookings (branch_id)
CREATE TABLE face_templates (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	embedding_encrypted BLOB NOT NULL, 
	algorithm VARCHAR(30) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	UNIQUE (member_id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_face_templates_branch_id ON face_templates (branch_id)
CREATE TABLE biometric_consents (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	policy_version VARCHAR(20) NOT NULL, 
	granted_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	revoked_at DATETIME, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_biometric_consents_member_id ON biometric_consents (member_id)
CREATE TABLE checkins (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	method VARCHAR(10) NOT NULL, 
	result VARCHAR(10) NOT NULL, 
	denial_reason VARCHAR(60) NOT NULL, 
	qr_jti_hash VARCHAR(64), 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	checked_out_at DATETIME, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_checkins_created_at ON checkins (created_at)
CREATE UNIQUE INDEX uq_checkins_qr_jti_hash ON checkins (qr_jti_hash)
CREATE INDEX ix_checkins_member_id ON checkins (member_id)
CREATE INDEX ix_checkins_branch_id ON checkins (branch_id)
CREATE TABLE memberships (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	plan_name VARCHAR(60) NOT NULL, 
	started_at DATETIME NOT NULL, 
	expires_at DATETIME NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	price_rial INTEGER NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_memberships_branch_id ON memberships (branch_id)
CREATE INDEX ix_memberships_member_id ON memberships (member_id)
CREATE INDEX ix_memberships_status ON memberships (status)
CREATE INDEX ix_memberships_expires_at ON memberships (expires_at)
CREATE TABLE notifications (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	channel VARCHAR(10) NOT NULL, 
	title VARCHAR(120) NOT NULL, 
	body TEXT NOT NULL, 
	kind VARCHAR(30) NOT NULL, 
	read_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_notifications_created_at ON notifications (created_at)
CREATE INDEX ix_notifications_kind ON notifications (kind)
CREATE INDEX ix_notifications_member_id ON notifications (member_id)
CREATE TABLE nutrition_plans (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	coach_id INTEGER, 
	status VARCHAR(20) NOT NULL, 
	daily_kcal INTEGER NOT NULL, 
	protein_g INTEGER NOT NULL, 
	carbs_g INTEGER NOT NULL, 
	fat_g INTEGER NOT NULL, 
	engine_version VARCHAR(20) NOT NULL, 
	llm_explanation TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id)
)
CREATE INDEX ix_nutrition_plans_created_at ON nutrition_plans (created_at)
CREATE INDEX ix_nutrition_plans_member_id ON nutrition_plans (member_id)
CREATE INDEX ix_nutrition_plans_status ON nutrition_plans (status)
CREATE INDEX ix_nutrition_plans_branch_id ON nutrition_plans (branch_id)
CREATE TABLE food_logs (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	food_id INTEGER NOT NULL, 
	logged_for_date VARCHAR(10) NOT NULL, 
	meal_slot VARCHAR(20) NOT NULL, 
	grams FLOAT NOT NULL, 
	source VARCHAR(20) NOT NULL, 
	notes TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(food_id) REFERENCES food_items (id) ON DELETE RESTRICT
)
CREATE INDEX ix_food_logs_branch_id ON food_logs (branch_id)
CREATE INDEX ix_food_logs_member_id ON food_logs (member_id)
CREATE INDEX ix_food_logs_created_at ON food_logs (created_at)
CREATE INDEX ix_food_logs_food_id ON food_logs (food_id)
CREATE INDEX ix_food_logs_logged_for_date ON food_logs (logged_for_date)
CREATE TABLE body_weight_logs (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	logged_for_date VARCHAR(10) NOT NULL, 
	weight_kg FLOAT NOT NULL, 
	source VARCHAR(20) NOT NULL, 
	notes TEXT NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_body_weight_logs_logged_for_date ON body_weight_logs (logged_for_date)
CREATE INDEX ix_body_weight_logs_created_at ON body_weight_logs (created_at)
CREATE INDEX ix_body_weight_logs_member_id ON body_weight_logs (member_id)
CREATE INDEX ix_body_weight_logs_branch_id ON body_weight_logs (branch_id)
CREATE TABLE payments (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	amount_rial INTEGER NOT NULL, 
	method VARCHAR(20) NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	coach_id INTEGER, 
	reference_id VARCHAR(80) NOT NULL, 
	gateway_authority VARCHAR(80), 
	description VARCHAR(200) NOT NULL, 
	paid_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id)
)
CREATE INDEX ix_payments_branch_id ON payments (branch_id)
CREATE INDEX ix_payments_member_id ON payments (member_id)
CREATE INDEX ix_payments_created_at ON payments (created_at)
CREATE INDEX ix_payments_status ON payments (status)
CREATE UNIQUE INDEX uq_payments_gateway_authority_nonnull ON payments (gateway_authority) WHERE gateway_authority IS NOT NULL
CREATE TABLE wallet_transactions (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	amount_rial INTEGER NOT NULL, 
	kind VARCHAR(20) NOT NULL, 
	description VARCHAR(200) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE
)
CREATE INDEX ix_wallet_transactions_member_id ON wallet_transactions (member_id)
CREATE INDEX ix_wallet_transactions_created_at ON wallet_transactions (created_at)
CREATE INDEX ix_wallet_transactions_branch_id ON wallet_transactions (branch_id)
CREATE TABLE workout_programs (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	coach_id INTEGER, 
	status VARCHAR(20) NOT NULL, 
	goal VARCHAR(60) NOT NULL, 
	engine_version VARCHAR(20) NOT NULL, 
	llm_explanation TEXT NOT NULL, 
	reject_reason TEXT NOT NULL, 
	safety_flags TEXT NOT NULL, 
	approved_at DATETIME, 
	approved_by INTEGER, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(coach_id) REFERENCES users (id), 
	FOREIGN KEY(approved_by) REFERENCES users (id)
)
CREATE INDEX ix_workout_programs_status ON workout_programs (status)
CREATE INDEX ix_workout_programs_member_id ON workout_programs (member_id)
CREATE INDEX ix_workout_programs_created_at ON workout_programs (created_at)
CREATE INDEX ix_workout_programs_branch_id ON workout_programs (branch_id)
CREATE TABLE limb_measurements (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	measured_at DATETIME NOT NULL, 
	neck_cm DOUBLE, 
	chest_cm DOUBLE, 
	waist_cm DOUBLE, 
	hip_cm DOUBLE, 
	upper_arm_right_cm DOUBLE, 
	upper_arm_left_cm DOUBLE, 
	thigh_right_cm DOUBLE, 
	thigh_left_cm DOUBLE, 
	calf_right_cm DOUBLE, 
	calf_left_cm DOUBLE, 
	measured_by INTEGER, 
	quality VARCHAR(32), 
	notes TEXT NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(measured_by) REFERENCES users (id)
)
CREATE INDEX ix_limb_measurements_member_id ON limb_measurements (member_id)
CREATE INDEX ix_limb_measurements_branch_id ON limb_measurements (branch_id)
CREATE INDEX ix_limb_measurements_measured_at ON limb_measurements (measured_at)
CREATE TABLE product_variants (
	id INTEGER NOT NULL, 
	product_id INTEGER NOT NULL, 
	label VARCHAR(60) NOT NULL, 
	price_rial INTEGER, 
	stock_qty INTEGER NOT NULL, 
	is_active BOOLEAN NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(product_id) REFERENCES products (id) ON DELETE CASCADE
)
CREATE INDEX ix_product_variants_created_at ON product_variants (created_at)
CREATE INDEX ix_product_variants_product_id ON product_variants (product_id)
CREATE TABLE rule_runs (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	program_id INTEGER, 
	input_json TEXT NOT NULL, 
	output_json TEXT NOT NULL, 
	engine_version VARCHAR(20) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(program_id) REFERENCES workout_programs (id) ON DELETE SET NULL
)
CREATE INDEX ix_rule_runs_member_id ON rule_runs (member_id)
CREATE TABLE domain_scores (
	id INTEGER NOT NULL, 
	assessment_id INTEGER NOT NULL, 
	domain INTEGER NOT NULL, 
	score INTEGER NOT NULL, 
	notes TEXT NOT NULL, 
	PRIMARY KEY (id), 
	CONSTRAINT uq_assessment_domain UNIQUE (assessment_id, domain), 
	FOREIGN KEY(assessment_id) REFERENCES assessments (id) ON DELETE CASCADE
)
CREATE INDEX ix_domain_scores_assessment_id ON domain_scores (assessment_id)
CREATE TABLE axis_scores (
	id INTEGER NOT NULL, 
	assessment_id INTEGER NOT NULL, 
	axis INTEGER NOT NULL, 
	score FLOAT, 
	quality VARCHAR(20) NOT NULL, 
	rule_version VARCHAR(40) NOT NULL, 
	PRIMARY KEY (id), 
	CONSTRAINT uq_axis_score UNIQUE (assessment_id, axis), 
	FOREIGN KEY(assessment_id) REFERENCES axis_assessments (id) ON DELETE CASCADE
)
CREATE INDEX ix_axis_scores_assessment_id ON axis_scores (assessment_id)
CREATE TABLE field_test_results (
	id INTEGER NOT NULL, 
	assessment_id INTEGER NOT NULL, 
	test_key VARCHAR(40) NOT NULL, 
	raw_value FLOAT NOT NULL, 
	unit VARCHAR(20) NOT NULL, 
	percentile FLOAT, 
	quality VARCHAR(20) NOT NULL, 
	rule_version VARCHAR(40) NOT NULL, 
	norm_source VARCHAR(300) NOT NULL, 
	measured_by INTEGER, 
	notes TEXT NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(assessment_id) REFERENCES axis_assessments (id) ON DELETE CASCADE, 
	FOREIGN KEY(measured_by) REFERENCES users (id)
)
CREATE INDEX ix_field_test_results_assessment_id ON field_test_results (assessment_id)
CREATE INDEX ix_field_test_results_test_key ON field_test_results (test_key)
CREATE TABLE messages (
	id INTEGER NOT NULL, 
	conversation_id INTEGER NOT NULL, 
	sender_id INTEGER NOT NULL, 
	sender_role VARCHAR(20) NOT NULL, 
	body TEXT NOT NULL, 
	read_at DATETIME, 
	is_system BOOLEAN NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(conversation_id) REFERENCES conversations (id) ON DELETE CASCADE, 
	FOREIGN KEY(sender_id) REFERENCES users (id) ON DELETE RESTRICT
)
CREATE INDEX ix_messages_sender_id ON messages (sender_id)
CREATE INDEX ix_messages_created_at ON messages (created_at)
CREATE INDEX ix_messages_conversation_id ON messages (conversation_id)
CREATE TABLE meal_items (
	id INTEGER NOT NULL, 
	plan_id INTEGER NOT NULL, 
	food_id INTEGER NOT NULL, 
	meal_slot VARCHAR(20) NOT NULL, 
	grams INTEGER NOT NULL, 
	"order" INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(plan_id) REFERENCES nutrition_plans (id) ON DELETE CASCADE, 
	FOREIGN KEY(food_id) REFERENCES food_items (id) ON DELETE RESTRICT
)
CREATE INDEX ix_meal_items_plan_id ON meal_items (plan_id)
CREATE TABLE program_weeks (
	id INTEGER NOT NULL, 
	program_id INTEGER NOT NULL, 
	week_number INTEGER NOT NULL, 
	focus VARCHAR(120) NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(program_id) REFERENCES workout_programs (id) ON DELETE CASCADE
)
CREATE INDEX ix_program_weeks_program_id ON program_weeks (program_id)
CREATE TABLE set_feedbacks (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	program_id INTEGER, 
	movement_id VARCHAR(60) NOT NULL, 
	weight FLOAT NOT NULL, 
	target_reps INTEGER NOT NULL, 
	reps_done INTEGER NOT NULL, 
	rir FLOAT, 
	soreness INTEGER, 
	notes TEXT NOT NULL, 
	client_id VARCHAR(64), 
	device_id VARCHAR(64), 
	client_updated_at DATETIME, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(program_id) REFERENCES workout_programs (id) ON DELETE SET NULL
)
CREATE INDEX ix_set_feedbacks_member_id ON set_feedbacks (member_id)
CREATE INDEX ix_set_feedbacks_created_at ON set_feedbacks (created_at)
CREATE INDEX ix_set_feedbacks_client_id ON set_feedbacks (client_id)
CREATE INDEX ix_set_feedbacks_branch_id ON set_feedbacks (branch_id)
CREATE TABLE cart_items (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	product_id INTEGER NOT NULL, 
	variant_id INTEGER, 
	qty INTEGER NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(product_id) REFERENCES products (id) ON DELETE CASCADE, 
	FOREIGN KEY(variant_id) REFERENCES product_variants (id) ON DELETE SET NULL
)
CREATE INDEX ix_cart_items_product_id ON cart_items (product_id)
CREATE INDEX ix_cart_items_member_id ON cart_items (member_id)
CREATE INDEX ix_cart_items_created_at ON cart_items (created_at)
CREATE TABLE orders (
	id INTEGER NOT NULL, 
	member_id INTEGER NOT NULL, 
	status VARCHAR(20) NOT NULL, 
	total_rial INTEGER NOT NULL, 
	payment_id INTEGER, 
	note VARCHAR(200) NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	branch_id INTEGER NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(member_id) REFERENCES members (id) ON DELETE CASCADE, 
	FOREIGN KEY(payment_id) REFERENCES payments (id) ON DELETE SET NULL
)
CREATE INDEX ix_orders_member_id ON orders (member_id)
CREATE INDEX ix_orders_payment_id ON orders (payment_id)
CREATE INDEX ix_orders_created_at ON orders (created_at)
CREATE INDEX ix_orders_branch_id ON orders (branch_id)
CREATE INDEX ix_orders_status ON orders (status)
CREATE TABLE program_exercises (
	id INTEGER NOT NULL, 
	week_id INTEGER NOT NULL, 
	exercise_id INTEGER NOT NULL, 
	day INTEGER NOT NULL, 
	"order" INTEGER NOT NULL, 
	sets INTEGER NOT NULL, 
	reps VARCHAR(20) NOT NULL, 
	load_pct INTEGER NOT NULL, 
	rest_seconds INTEGER NOT NULL, 
	notes TEXT NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(week_id) REFERENCES program_weeks (id) ON DELETE CASCADE, 
	FOREIGN KEY(exercise_id) REFERENCES exercises (id) ON DELETE RESTRICT
)
CREATE INDEX ix_program_exercises_week_id ON program_exercises (week_id)
CREATE TABLE order_items (
	id INTEGER NOT NULL, 
	order_id INTEGER NOT NULL, 
	product_id INTEGER NOT NULL, 
	variant_id INTEGER, 
	title_snapshot VARCHAR(120) NOT NULL, 
	unit_price_rial INTEGER NOT NULL, 
	qty INTEGER NOT NULL, 
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	updated_at DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL, 
	PRIMARY KEY (id), 
	FOREIGN KEY(order_id) REFERENCES orders (id) ON DELETE CASCADE, 
	FOREIGN KEY(product_id) REFERENCES products (id), 
	FOREIGN KEY(variant_id) REFERENCES product_variants (id) ON DELETE SET NULL
)
CREATE INDEX ix_order_items_order_id ON order_items (order_id)
CREATE INDEX ix_order_items_created_at ON order_items (created_at)