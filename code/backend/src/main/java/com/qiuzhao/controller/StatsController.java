package com.qiuzhao.controller;

import com.qiuzhao.common.Result;
import com.qiuzhao.dto.stats.SummaryVO;
import com.qiuzhao.dto.stats.WeekTrendVO;
import com.qiuzhao.service.StatsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 统计接口
 */
@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;

    /** 看板汇总 */
    @GetMapping("/summary")
    public Result<SummaryVO> summary() {
        return Result.ok(statsService.summary());
    }

    /** 每周投递趋势 */
    @GetMapping("/trend")
    public Result<List<WeekTrendVO>> trend() {
        return Result.ok(statsService.trend());
    }
}
