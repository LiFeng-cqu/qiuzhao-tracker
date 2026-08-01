package com.qiuzhao.common;

import lombok.Getter;

/**
 * 业务异常，由全局异常处理器统一转为 Result 返回
 */
@Getter
public class BizException extends RuntimeException {
    private final Integer code;

    public BizException(String message) {
        this(400, message);
    }

    public BizException(Integer code, String message) {
        super(message);
        this.code = code;
    }
}
