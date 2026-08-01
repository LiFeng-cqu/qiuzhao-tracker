package com.qiuzhao.service;

import com.qiuzhao.constant.ApplicationStatus;
import com.qiuzhao.dto.stats.StatusCount;
import com.qiuzhao.dto.stats.SummaryVO;
import com.qiuzhao.dto.stats.WeekTrendVO;
import com.qiuzhao.entity.Application;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * 统计服务：从投递记录计算看板数据
 */
@Service
@RequiredArgsConstructor
public class StatsService {

    private final ApplicationService applicationService;

    public SummaryVO summary() {
        List<Application> apps = applicationService.listAll();
        SummaryVO vo = new SummaryVO();
        Map<String, Long> distribution = new TreeMap<>();
        long inProgress = 0;
        for (Application app : apps) {
            distribution.merge(app.getStatus(), 1L, Long::sum);
            if (!ApplicationStatus.TERMINAL.contains(app.getStatus())
                    && !ApplicationStatus.DRAFT.equals(app.getStatus())) {
                inProgress++;
            }
        }
        long total = apps.size();
        long offer = distribution.getOrDefault(ApplicationStatus.OFFER, 0L);
        long rejected = distribution.getOrDefault(ApplicationStatus.REJECTED, 0L);
        long closed = distribution.getOrDefault(ApplicationStatus.CLOSED, 0L);

        vo.setTotal(total);
        vo.setInProgress(inProgress);
        vo.setOffer(offer);
        vo.setRejected(rejected);
        vo.setClosed(closed);
        vo.setOfferRate(total == 0 ? 0.0 : Math.round(offer * 10000.0 / total) / 100.0);

        List<StatusCount> list = new ArrayList<>();
        distribution.forEach((status, count) -> list.add(new StatusCount(status, count)));
        list.sort(Comparator.comparing(StatusCount::getCount).reversed());
        vo.setStatusDistribution(list);
        return vo;
    }

    /** 每周新增投递数（按 ISO 周，取周一的日期作为桶标签） */
    public List<WeekTrendVO> trend() {
        List<Application> apps = applicationService.listAll();
        Map<LocalDate, Long> byWeek = new TreeMap<>();
        for (Application app : apps) {
            if (app.getCreatedAt() == null) {
                continue;
            }
            LocalDate date = app.getCreatedAt().toLocalDate();
            LocalDate weekStart = date.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
            byWeek.merge(weekStart, 1L, Long::sum);
        }
        List<WeekTrendVO> result = new ArrayList<>();
        byWeek.forEach((week, count) -> result.add(new WeekTrendVO(week.toString(), count)));
        return result;
    }
}
