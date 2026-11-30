import { Component, inject, OnInit, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { TaskFormControl, TaskRequest, TaskResponse } from '../task';
import { TaskService } from '../../services/task-service';
import { HttpErrorResponse } from '@angular/common/http';
import { InvalidField } from '../../common/validations/invalid-field';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-task-registration',
  styleUrl: './task-registration.scss',
  templateUrl: './task-registration.html',
})
export class TaskRegistration implements OnInit{
  form!: FormGroup<TaskFormControl>;

  // service
  service = inject(TaskService);

  // event
  cancel = output<void>();
  created = output<TaskResponse>();

  ngOnInit(): void {
    this.initializeFormGroup();
  }

  onClickCancelBtn(){
    this.cancel.emit();
  }

  // on submit create task
  onSubmit(): void{
    if(this.isFormInvalid()) return;

    this.createTask();
  }
  
  private applyApiError(invalidFieldList: InvalidField[]): void{
    invalidFieldList.forEach(invalidField => {
      const control = this.form.get(invalidField.name);
      if(control){
        control.setErrors({apiError: invalidField.error});
        control.markAsTouched();
      }
    });
  }
  
  private createTask(): void{
    const payload: TaskRequest = {
      ...this.form.getRawValue(),
      taskStatusCode: 2 // initialize with 2 === 'InProgress'
    }

    this.service.create(payload).subscribe({
      next: (response) => {
        console.log('Task created succefully.', response);

        this.created.emit(response);
      },
      error: (error) => this.handleApiErrorResponse(error)
    });
  }

  private handleApiErrorResponse(responseError: HttpErrorResponse): void{
    // 422 = Unprocessable Content
    if(responseError.status === 422 && responseError.error?.invalidFieldList){
      this.applyApiError(responseError.error?.invalidFieldList);
    } else{
      console.log("Unexpected error.");
    }
  }

  private initializeFormGroup(){
    this.form = new FormGroup<TaskFormControl>({
      title: new FormControl('', {
        nonNullable: true, 
        validators: [Validators.required]
      }),
      description: new FormControl(),
      dueDate: new FormControl('', {
        nonNullable: true, 
        validators: [Validators.required]
      })
    })
  }

  private isFormInvalid(): boolean{
    if(this.form.invalid){
      this.form.markAllAsTouched();

      return true;
    }

    return false;
  }
}
