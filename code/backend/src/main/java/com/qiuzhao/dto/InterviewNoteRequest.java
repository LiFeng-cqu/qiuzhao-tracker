package com.qiuzhao.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDate;

/**
 * 面试笔记新增/编辑请求
 */
@Data
public class InterviewNoteRequest {

    @Size(max = 20, message = "轮次名称过长")
    private String round;

    /** 面试日期 */
    private LocalDate noteDate;

    private String content;

    private String questions;

    /** 自评 1-5 */
    private Integer selfRating;
}
