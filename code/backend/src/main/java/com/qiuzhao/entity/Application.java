package com.qiuzhao.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.qiuzhao.config.handler.MapJsonTypeHandler;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * 投递记录实体
 */
@Data
@TableName(value = "application", autoResultMap = true)
public class Application {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 公司 */
    private String company;

    /** 岗位 */
    private String position;

    /** 投递渠道 */
    private String channel;

    /** 城市 */
    private String city;

    /** 薪资（文本，如 "20k×15"） */
    private String salary;

    /** 内推人 */
    private String referrer;

    /** 投递链接 */
    private String url;

    /** 当前状态 */
    private String status;

    /** 各状态到达日期，如 {"one_screen":"2026-08-01"} */
    @TableField(typeHandler = MapJsonTypeHandler.class)
    private Map<String, String> statusDates = new HashMap<>();

    /** 备注 */
    private String notes;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
