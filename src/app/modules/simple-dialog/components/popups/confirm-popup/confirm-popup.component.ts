import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";


export interface IConfirmPopupData {
  message: string;
}

@Component({
  selector: 'app-confirm-popup',
  templateUrl: './confirm-popup.component.html',
  styleUrls: ['./confirm-popup.component.scss']
})
export class ConfirmPopupComponent implements OnInit {

  constructor(
    private ref: MatDialogRef<ConfirmPopupComponent, undefined | 'confirmed' | "canceled">,
    @Inject(MAT_DIALOG_DATA) public data: IConfirmPopupData,
  ) { }

  ngOnInit(): void {
  }

  confirm(): void {
    this.ref.close('confirmed');
  }

  cancel(): void {
    this.ref.close('canceled');
  }

}
