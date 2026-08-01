package com.qiuzhao;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.qiuzhao.mapper")
public class QiuzhaoBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(QiuzhaoBackendApplication.class, args);
	}

}
