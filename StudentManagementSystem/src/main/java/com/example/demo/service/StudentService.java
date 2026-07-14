package com.example.demo.service;

import java.util.List;

import com.example.demo.dto.StudentDto;

public interface StudentService {

	public StudentDto create(StudentDto std);
	public List<StudentDto> list(int page, int size,String sortby, String sorttype);
	public StudentDto retrive(int id);
	public StudentDto update(StudentDto std, int id);
	public void distroy(int id);
	
}
