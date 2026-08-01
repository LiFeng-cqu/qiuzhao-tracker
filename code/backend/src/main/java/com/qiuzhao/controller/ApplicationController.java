package com.qiuzhao.controller;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.qiuzhao.common.Result;
import com.qiuzhao.dto.ApplicationDetailVO;
import com.qiuzhao.dto.ApplicationRequest;
import com.qiuzhao.dto.InterviewNoteRequest;
import com.qiuzhao.dto.StatusUpdateRequest;
import com.qiuzhao.entity.Application;
import com.qiuzhao.entity.InterviewNote;
import com.qiuzhao.service.ApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * 投递记录接口
 */
@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private static final String[] CSV_HEADER = {
            "ID", "公司", "岗位", "状态", "投递渠道", "城市", "薪资", "内推人", "投递链接", "备注", "创建时间", "更新时间"
    };

    private final ApplicationService applicationService;

    /** 分页列表 + 筛选 */
    @GetMapping
    public Result<Page<Application>> page(
            @RequestParam(defaultValue = "1") long page,
            @RequestParam(defaultValue = "20") long size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String channel) {
        return Result.ok(applicationService.page(page, size, keyword, status, channel));
    }

    /** 详情（含面试笔记） */
    @GetMapping("/{id}")
    public Result<ApplicationDetailVO> detail(@PathVariable Long id) {
        return Result.ok(applicationService.getDetail(id));
    }

    /** 新增 */
    @PostMapping
    public Result<Application> create(@Valid @RequestBody ApplicationRequest req) {
        return Result.ok(applicationService.create(req));
    }

    /** 编辑 */
    @PutMapping("/{id}")
    public Result<Application> update(@PathVariable Long id, @Valid @RequestBody ApplicationRequest req) {
        return Result.ok(applicationService.update(id, req));
    }

    /** 删除 */
    @DeleteMapping("/{id}")
    public Result<Void> delete(@PathVariable Long id) {
        applicationService.delete(id);
        return Result.ok();
    }

    /** 状态流转 */
    @PatchMapping("/{id}/status")
    public Result<Application> updateStatus(@PathVariable Long id, @Valid @RequestBody StatusUpdateRequest req) {
        return Result.ok(applicationService.updateStatus(id, req.getStatus()));
    }

    /** 新增面试笔记 */
    @PostMapping("/{id}/notes")
    public Result<InterviewNote> addNote(@PathVariable Long id, @RequestBody InterviewNoteRequest req) {
        return Result.ok(applicationService.addNote(id, req));
    }

    /** 编辑面试笔记 */
    @PutMapping("/{id}/notes/{noteId}")
    public Result<InterviewNote> updateNote(@PathVariable Long id, @PathVariable Long noteId,
                                            @RequestBody InterviewNoteRequest req) {
        return Result.ok(applicationService.updateNote(id, noteId, req));
    }

    /** 删除面试笔记 */
    @DeleteMapping("/{id}/notes/{noteId}")
    public Result<Void> deleteNote(@PathVariable Long id, @PathVariable Long noteId) {
        applicationService.deleteNote(id, noteId);
        return Result.ok();
    }

    /** 导出 CSV（带 BOM，Excel 打开中文不乱码） */
    @GetMapping("/export/csv")
    public ResponseEntity<byte[]> exportCsv() {
        List<Application> apps = applicationService.listAll();
        StringBuilder sb = new StringBuilder("﻿"); // BOM
        sb.append(String.join(",", CSV_HEADER)).append("\n");
        for (Application a : apps) {
            sb.append(a.getId()).append(",")
                    .append(escape(a.getCompany())).append(",")
                    .append(escape(a.getPosition())).append(",")
                    .append(escape(a.getStatus())).append(",")
                    .append(escape(a.getChannel())).append(",")
                    .append(escape(a.getCity())).append(",")
                    .append(escape(a.getSalary())).append(",")
                    .append(escape(a.getReferrer())).append(",")
                    .append(escape(a.getUrl())).append(",")
                    .append(escape(a.getNotes())).append(",")
                    .append(a.getCreatedAt()).append(",")
                    .append(a.getUpdatedAt()).append("\n");
        }
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=qiuzhao_applications.csv")
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .body(sb.toString().getBytes(StandardCharsets.UTF_8));
    }

    /** CSV 字段转义：含逗号/引号/换行时用引号包裹 */
    private String escape(String s) {
        if (s == null) {
            return "";
        }
        if (s.contains(",") || s.contains("\"") || s.contains("\n")) {
            return "\"" + s.replace("\"", "\"\"") + "\"";
        }
        return s;
    }
}
