import {Component, Inject, inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UntypedFormControl, Validators} from "@angular/forms";

export interface ISaveNamePopupData {
  message: string;
}

@Component({
  selector: 'app-save-name-popup',
  templateUrl: './save-name-popup.component.html',
  styleUrls: ['./save-name-popup.component.scss']
})
export class SaveNamePopupComponent implements OnInit {

  nameControl = new UntypedFormControl('', [Validators.required, Validators.minLength(3)]);

  constructor(
    private ref: MatDialogRef<SaveNamePopupComponent, undefined | string>,
    @Inject(MAT_DIALOG_DATA) public data: ISaveNamePopupData,
  ) { }

  ngOnInit(): void {
  }

  saveName(): void {
    console.log('saveName');

    let savedName = this.nameControl.value;
    this.ref.close(savedName);
  }

}
