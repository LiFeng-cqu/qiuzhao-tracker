package com.qiuzhao.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.Map;

/**
 * 投递记录新增/编辑请求
 */
@Data
public class ApplicationRequest {

    @NotBlank(message = "公司不能为空")
    @Size(max = 100, message = "公司名过长")
    private String company;

    @NotBlank(message = "岗位不能为空")
    @Size(max = 100, message = "岗位名称过长")
    private String position;

    @Size(max = 50, message = "渠道名称过长")
    private String channel;

    @Size(max = 50, message = "城市名称过长")
    private String city;

    @Size(max = 50, message = "薪资文本过长")
    private String salary;

    @Size(max = 50, message = "内推人姓名过长")
    private String referrer;

    @Size(max = 500, message = "链接过长")
    private String url;

    /** 状态，缺省为 draft */
    private String status = "draft";

    /** 各状态到达日期 */
    private Map<String, String> statusDates;

    private String notes;
}
