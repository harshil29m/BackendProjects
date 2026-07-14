package com.example.demo.util;

import org.springframework.stereotype.Service;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class APIResponse {
	
		String message;
		boolean success;
}