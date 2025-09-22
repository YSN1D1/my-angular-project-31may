import {Component, Inject, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";

export interface IFirstPopupData {
  title: string;
  message: string;
}

@Component({
  selector: 'app-first-popup',
  templateUrl: './first-popup.component.html',
  styleUrls: ['./first-popup.component.scss']
})
export class FirstPopupComponent implements OnInit {

  constructor(
    private ref: MatDialogRef<FirstPopupComponent, undefined | 'closeButton' | 'none'>,
    @Inject(MAT_DIALOG_DATA) public data: IFirstPopupData,
  ) { }

  ngOnInit(): void {
  }

  closePopup(): void {
    this.ref.close('none');
  }

}
