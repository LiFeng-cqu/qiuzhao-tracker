package com.qiuzhao.dto;

import com.qiuzhao.entity.Application;
import com.qiuzhao.entity.InterviewNote;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

/**
 * 投递记录详情：记录 + 面试笔记列表
 */
@Data
@AllArgsConstructor
public class ApplicationDetailVO {
    private Application application;
    private List<InterviewNote> notes;
}
