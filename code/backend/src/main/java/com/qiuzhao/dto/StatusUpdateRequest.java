package com.qiuzhao.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * 状态流转请求
 */
@Data
public class StatusUpdateRequest {

    @NotBlank(message = "状态不能为空")
    private String status;
}
