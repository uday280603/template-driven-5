import { NgForOfContext } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {

  @ViewChild('reviewForm')reviewForm!: NgForm

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onAddReview(){
    console.log(this.reviewForm);
    this.reviewForm.reset();
    this._snackbar.openSnackbar(`REVIEW SUBMITTED..!`)

  }

}
