-- 秋招投递追踪系统 初始化脚本
-- 用法: mysql -u root -p < init.sql

CREATE DATABASE IF NOT EXISTS qiuzhao_tracker
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE qiuzhao_tracker;

-- 投递记录表
CREATE TABLE IF NOT EXISTS application (
  id            BIGINT PRIMARY KEY AUTO_INCREMENT,
  company       VARCHAR(100) NOT NULL COMMENT '公司',
  position      VARCHAR(100) NOT NULL COMMENT '岗位',
  channel       VARCHAR(50)  DEFAULT NULL COMMENT '投递渠道',
  city          VARCHAR(50)  DEFAULT NULL COMMENT '城市',
  salary        VARCHAR(50)  DEFAULT NULL COMMENT '薪资（文本）',
  referrer      VARCHAR(50)  DEFAULT NULL COMMENT '内推人',
  url           VARCHAR(500) DEFAULT NULL COMMENT '投递链接',
  status        VARCHAR(20)  NOT NULL DEFAULT 'draft' COMMENT '当前状态',
  status_dates  JSON         DEFAULT NULL COMMENT '各状态到达日期 {"one_screen":"2026-08-01"}',
  notes         TEXT         DEFAULT NULL COMMENT '备注',
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='投递记录';

-- 面试笔记表
CREATE TABLE IF NOT EXISTS interview_note (
  id             BIGINT PRIMARY KEY AUTO_INCREMENT,
  application_id BIGINT      NOT NULL COMMENT '所属投递记录',
  round          VARCHAR(20) DEFAULT NULL COMMENT '轮次：一面/二面/HR面',
  note_date      DATE        DEFAULT NULL COMMENT '面试日期',
  content        TEXT        DEFAULT NULL COMMENT '复盘内容',
  questions      TEXT        DEFAULT NULL COMMENT '问题记录',
  self_rating    TINYINT     DEFAULT NULL COMMENT '自评 1-5',
  created_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_application (application_id),
  CONSTRAINT fk_note_application FOREIGN KEY (application_id) REFERENCES application(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='面试笔记';
