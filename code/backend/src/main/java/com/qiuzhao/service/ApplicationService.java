package com.qiuzhao.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.qiuzhao.common.BizException;
import com.qiuzhao.constant.ApplicationStatus;
import com.qiuzhao.dto.ApplicationDetailVO;
import com.qiuzhao.dto.ApplicationRequest;
import com.qiuzhao.dto.InterviewNoteRequest;
import com.qiuzhao.entity.Application;
import com.qiuzhao.entity.InterviewNote;
import com.qiuzhao.mapper.ApplicationMapper;
import com.qiuzhao.mapper.InterviewNoteMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 投递记录业务逻辑
 */
@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationMapper applicationMapper;
    private final InterviewNoteMapper noteMapper;

    /** 已知状态集合（含终止态） */
    private static final Map<String, String> VALID_STATUSES = Map.ofEntries(
            Map.entry(ApplicationStatus.DRAFT, "draft"),
            Map.entry(ApplicationStatus.APPLIED, "applied"),
            Map.entry(ApplicationStatus.WRITTEN_TEST, "written_test"),
            Map.entry(ApplicationStatus.ONE_SCREEN, "one_screen"),
            Map.entry(ApplicationStatus.SECOND_SCREEN, "second_screen"),
            Map.entry(ApplicationStatus.THIRD_SCREEN, "third_screen"),
            Map.entry(ApplicationStatus.HR, "hr"),
            Map.entry(ApplicationStatus.OFFER, "offer"),
            Map.entry(ApplicationStatus.REJECTED, "rejected"),
            Map.entry(ApplicationStatus.CLOSED, "closed")
    );

    // ============ 查询 ============

    public Page<Application> page(long page, long size, String keyword, String status, String channel) {
        LambdaQueryWrapper<Application> wrapper = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            wrapper.and(w -> w.like(Application::getCompany, keyword)
                    .or().like(Application::getPosition, keyword));
        }
        if (StringUtils.hasText(status)) {
            wrapper.eq(Application::getStatus, status);
        }
        if (StringUtils.hasText(channel)) {
            wrapper.eq(Application::getChannel, channel);
        }
        wrapper.orderByDesc(Application::getCreatedAt);
        return applicationMapper.selectPage(new Page<>(page, size), wrapper);
    }

    public List<Application> listAll() {
        return applicationMapper.selectList(
                new LambdaQueryWrapper<Application>().orderByDesc(Application::getCreatedAt));
    }

    public ApplicationDetailVO getDetail(Long id) {
        Application app = getRequired(id);
        List<InterviewNote> notes = noteMapper.selectList(
                new LambdaQueryWrapper<InterviewNote>()
                        .eq(InterviewNote::getApplicationId, id)
                        .orderByDesc(InterviewNote::getCreatedAt));
        return new ApplicationDetailVO(app, notes);
    }

    // ============ 增删改 ============

    public Application create(ApplicationRequest req) {
        validateStatus(req.getStatus());
        Application app = new Application();
        applyRequest(app, req);
        app.setCreatedAt(LocalDateTime.now());
        app.setUpdatedAt(LocalDateTime.now());
        recordStatusDate(app, app.getStatus());
        applicationMapper.insert(app);
        return app;
    }

    public Application update(Long id, ApplicationRequest req) {
        Application app = getRequired(id);
        validateStatus(req.getStatus());
        String oldStatus = app.getStatus();
        applyRequest(app, req);
        if (!oldStatus.equals(app.getStatus())) {
            // 编辑时改了状态，补记新状态的日期
            recordStatusDate(app, app.getStatus());
        }
        app.setUpdatedAt(LocalDateTime.now());
        applicationMapper.updateById(app);
        return app;
    }

    @Transactional
    public void delete(Long id) {
        Application app = getRequired(id);
        // 面试笔记由外键 ON DELETE CASCADE 级联删除，此处显式删除确保跨库行为一致
        noteMapper.delete(new LambdaQueryWrapper<InterviewNote>().eq(InterviewNote::getApplicationId, id));
        applicationMapper.deleteById(app.getId());
    }

    /** 状态流转：设置新状态并自动记录到达日期 */
    public Application updateStatus(Long id, String status) {
        Application app = getRequired(id);
        validateStatus(status);
        app.setStatus(status);
        recordStatusDate(app, status);
        app.setUpdatedAt(LocalDateTime.now());
        applicationMapper.updateById(app);
        return app;
    }

    // ============ 面试笔记 ============

    public InterviewNote addNote(Long appId, InterviewNoteRequest req) {
        getRequired(appId);
        InterviewNote note = new InterviewNote();
        applyNoteRequest(note, req);
        note.setApplicationId(appId);
        note.setCreatedAt(LocalDateTime.now());
        note.setUpdatedAt(LocalDateTime.now());
        noteMapper.insert(note);
        return note;
    }

    public InterviewNote updateNote(Long appId, Long noteId, InterviewNoteRequest req) {
        getRequired(appId);
        InterviewNote note = noteMapper.selectById(noteId);
        if (note == null || !note.getApplicationId().equals(appId)) {
            throw new BizException(404, "面试笔记不存在");
        }
        applyNoteRequest(note, req);
        note.setUpdatedAt(LocalDateTime.now());
        noteMapper.updateById(note);
        return note;
    }

    public void deleteNote(Long appId, Long noteId) {
        getRequired(appId);
        InterviewNote note = noteMapper.selectById(noteId);
        if (note == null || !note.getApplicationId().equals(appId)) {
            throw new BizException(404, "面试笔记不存在");
        }
        noteMapper.deleteById(noteId);
    }

    // ============ 私有方法 ============

    private Application getRequired(Long id) {
        Application app = applicationMapper.selectById(id);
        if (app == null) {
            throw new BizException(404, "投递记录不存在");
        }
        return app;
    }

    private void applyRequest(Application app, ApplicationRequest req) {
        app.setCompany(req.getCompany());
        app.setPosition(req.getPosition());
        app.setChannel(req.getChannel());
        app.setCity(req.getCity());
        app.setSalary(req.getSalary());
        app.setReferrer(req.getReferrer());
        app.setUrl(req.getUrl());
        app.setStatus(req.getStatus());
        app.setNotes(req.getNotes());
        if (req.getStatusDates() != null) {
            app.setStatusDates(new HashMap<>(req.getStatusDates()));
        } else if (app.getStatusDates() == null) {
            app.setStatusDates(new HashMap<>());
        }
    }

    private void applyNoteRequest(InterviewNote note, InterviewNoteRequest req) {
        note.setRound(req.getRound());
        note.setNoteDate(req.getNoteDate());
        note.setContent(req.getContent());
        note.setQuestions(req.getQuestions());
        note.setSelfRating(req.getSelfRating());
    }

    /** 若该状态日期尚未记录，则写入今天 */
    private void recordStatusDate(Application app, String status) {
        if (app.getStatusDates() == null) {
            app.setStatusDates(new HashMap<>());
        }
        if (app.getStatusDates().get(status) == null) {
            app.getStatusDates().put(status, LocalDate.now().toString());
        }
    }

    private void validateStatus(String status) {
        if (status == null || !VALID_STATUSES.containsKey(status)) {
            throw new BizException(400, "无效的状态: " + status);
        }
    }
}
