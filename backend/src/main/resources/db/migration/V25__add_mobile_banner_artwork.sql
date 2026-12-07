ALTER TABLE home_section
    ADD COLUMN mobile_image_url VARCHAR(500),
    ADD COLUMN mobile_position_x SMALLINT CHECK (mobile_position_x BETWEEN 0 AND 100),
    ADD COLUMN mobile_position_y SMALLINT CHECK (mobile_position_y BETWEEN 0 AND 100),
    ADD COLUMN right_mobile_image_url VARCHAR(500),
    ADD COLUMN right_mobile_position_x SMALLINT CHECK (right_mobile_position_x BETWEEN 0 AND 100),
    ADD COLUMN right_mobile_position_y SMALLINT CHECK (right_mobile_position_y BETWEEN 0 AND 100);
