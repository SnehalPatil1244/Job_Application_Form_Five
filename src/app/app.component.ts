import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  submitted = false
  skills = {
    html: false,
    css: false,
    js: false,
    angular: false
  }
  title = 'Job_Application_Form_Five';
  @ViewChild('JobForm') JobForm !: NgForm

  isSkillSelect(): boolean {
    return Object.values(this.skills).some(s => s)
  }


  onjobsubmit() {
    console.log(this.JobForm);
    this.submitted = true

    if (!this.isSkillSelect()) {
      return this.JobForm.control.markAllAsTouched()
    }

    if (this.JobForm.invalid) {
      return this.JobForm.control.markAllAsTouched()
    } else {


      this.JobForm.reset()
      this.submitted = false;
    }
  }
}
