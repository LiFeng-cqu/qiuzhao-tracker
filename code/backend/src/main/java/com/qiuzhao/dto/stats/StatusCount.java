package com.qiuzhao.dto.stats;

import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * 某状态的记录数
 */
@Data
@AllArgsConstructor
public class StatusCount {
    private String status;
    private Long count;
}
