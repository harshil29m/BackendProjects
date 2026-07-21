package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.StudentDto;
import com.example.demo.service.StudentService;
import com.example.demo.util.APIResponse;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {
	
	@Autowired
	StudentService service;

	@PostMapping("/")
	public ResponseEntity<StudentDto> create( @Valid @RequestBody StudentDto dto)
	{
		StudentDto CreateStudent = service.create(dto);
		return new ResponseEntity<>(CreateStudent,HttpStatus.CREATED);
	}
	
	@GetMapping("/")
	public ResponseEntity<List<StudentDto>> list(@RequestParam(defaultValue = "0",name = "page") int page,
			@RequestParam(defaultValue = "5" ,name="size") int size,
			@RequestParam(defaultValue = "name",name = "sortby") String sortby,
			@RequestParam(defaultValue = "asc" ,name="sorttype") String  sorttype
			)
	{
		
		List<StudentDto> all = service.list(page,size,sortby,sorttype);
		return new ResponseEntity<>(all, HttpStatus.OK);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<StudentDto> retrive(@PathVariable("id") int id)
	{
		StudentDto dto = service.retrive(id);
		return new ResponseEntity<>(dto,HttpStatus.OK);
	}
	
	
	@PutMapping("/{id}")
	public ResponseEntity<StudentDto> update(@RequestBody StudentDto dto , @PathVariable("id") int id)
	{
		StudentDto Updated = service.update(dto, id);
		return new ResponseEntity<>(Updated,HttpStatus.OK);
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<APIResponse> distroy(@PathVariable ("id") int id)
	{
		service.distroy(id);
		APIResponse resp = new APIResponse();
		resp.setMessage("Student Deleted Successfully..");
		resp.setSuccess(true);
		return new ResponseEntity<>(resp,HttpStatus.CREATED);
	}

}
