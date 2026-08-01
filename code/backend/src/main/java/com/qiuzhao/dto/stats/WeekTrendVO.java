package com.qiuzhao.dto.stats;

import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * 每周投递趋势
 */
@Data
@AllArgsConstructor
public class WeekTrendVO {
    /** 周一日期，如 2026-07-27 */
    private String week;
    private Long count;
}
