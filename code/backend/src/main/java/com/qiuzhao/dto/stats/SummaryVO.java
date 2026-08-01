package com.qiuzhao.dto.stats;

import lombok.Data;

import java.util.List;

/**
 * 看板汇总数据
 */
@Data
public class SummaryVO {
    /** 投递总数 */
    private long total;
    /** 进行中（已投递/笔试/面试中） */
    private long inProgress;
    /** 已拿 Offer */
    private long offer;
    /** 已拒绝 */
    private long rejected;
    /** 已结束 */
    private long closed;
    /** Offer 通过率（百分比，保留两位小数） */
    private double offerRate;
    /** 各状态分布（按数量降序） */
    private List<StatusCount> statusDistribution;
}
