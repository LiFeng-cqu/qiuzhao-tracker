package com.qiuzhao.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 面试笔记实体
 */
@Data
@TableName("interview_note")
public class InterviewNote {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 所属投递记录 id */
    private Long applicationId;

    /** 轮次：一面/二面/HR面 */
    private String round;

    /** 面试日期 */
    private LocalDate noteDate;

    /** 复盘内容 */
    private String content;

    /** 问题记录 */
    private String questions;

    /** 自评 1-5 */
    private Integer selfRating;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}
