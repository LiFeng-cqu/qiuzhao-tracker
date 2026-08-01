package com.qiuzhao.constant;

import java.util.Set;

/**
 * 投递状态常量。
 * 主链：待投递 → 已投递 → 笔试 → 一面 → 二面 → 三面 → HR面 → 终止态
 * 允许手动任意切换，进入终止态后流程视为结束
 */
public final class ApplicationStatus {

    public static final String DRAFT = "draft";              // 待投递
    public static final String APPLIED = "applied";          // 已投递
    public static final String WRITTEN_TEST = "written_test"; // 笔试
    public static final String ONE_SCREEN = "one_screen";    // 一面
    public static final String SECOND_SCREEN = "second_screen"; // 二面
    public static final String THIRD_SCREEN = "third_screen";  // 三面
    public static final String HR = "hr";                    // HR面
    public static final String OFFER = "offer";              // 已拿 Offer（终止态）
    public static final String REJECTED = "rejected";        // 已拒绝（终止态）
    public static final String CLOSED = "closed";            // 已结束（终止态）

    /** 终止态：流程结束 */
    public static final Set<String> TERMINAL = Set.of(OFFER, REJECTED, CLOSED);

    private ApplicationStatus() {
    }
}
