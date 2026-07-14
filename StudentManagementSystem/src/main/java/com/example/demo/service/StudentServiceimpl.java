package com.example.demo.service;



import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.example.demo.dto.StudentDto;
import com.example.demo.model.Student;
import com.example.demo.repo.StudentRepo;
import com.example.demo.util.ResourceNotFoundException;

@Service
public class StudentServiceimpl implements StudentService{

	@Autowired
	StudentRepo repo;
	
	@Autowired
	ModelMapper mapper;

	private org.springframework.data.domain.Pageable pageable;
	
	@Override
	public StudentDto create(StudentDto std) {
		
		// TODO Auto-generated method stub
		Student s = mapper.map(std, Student.class);
		Student create = repo.save(s);
		return mapper.map(create, StudentDto.class);
		
	}

	@Override
	public List<StudentDto> list(int page, int size,String sortby, String sorttype) {
		
		// TODO Auto-generated method stub
		Sort sort = sorttype.equals("asc")?Sort.by(sortby).ascending():Sort.by(sortby).descending();
		Pageable pageable = PageRequest.of(page, size,sort);
		Page<Student> stds = repo.findAll(pageable);
		Page<StudentDto> dtoPage = stds.map(student -> mapper.map(student, StudentDto.class));

		return dtoPage.getContent();
		
	}

	@Override
	public StudentDto retrive(int id) {
		
		// TODO Auto-generated method stub
		Student std = repo.findById(id).orElseThrow(()->new ResourceNotFoundException("Student", "ID", id));
		return mapper.map(std, StudentDto.class);
		
	}

	@Override
	public StudentDto update(StudentDto std, int id) {
		
		// TODO Auto-generated method stub
		Student stds = repo.findById(id).orElseThrow(()-> new ResourceNotFoundException("Student", "ID", id));
		stds.setName(std.getName());
		stds.setEmail(std.getEmail());
		stds.setPhone(std.getPhone());
		stds.setAge(std.getAge());
		stds.setCourse(std.getCourse());
		stds.setCity(std.getCity());
		return mapper.map(repo.save(stds), StudentDto.class);
		
	}

	@Override
	public void distroy(int id) {
		
		// TODO Auto-generated method stub
		Student std = repo.findById(id).orElseThrow(()-> new ResourceNotFoundException("Student", "ID", id));
		repo.delete(std);
		
	}

}
