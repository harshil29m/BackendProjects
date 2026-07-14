package com.example.demo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class StudentDto {

	private int id;
	
	@NotBlank(message = "Name is Required.")
	private String name;
	
	private String email;
	
	private String phone;
	
	private int age;
	
	private String course;
	
	private String city;
	
	
	
}
