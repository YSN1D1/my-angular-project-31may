import { Component, OnInit } from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {FirstPopupComponent, IFirstPopupData} from "../popups/first-popup/first-popup.component";
import {ConfirmPopupComponent, IConfirmPopupData} from "../popups/confirm-popup/confirm-popup.component";
import {ISaveNamePopupData, SaveNamePopupComponent} from "../popups/save-name-popup/save-name-popup.component";

@Component({
  selector: 'app-simple-dialog',
  templateUrl: './simple-dialog.component.html',
  styleUrls: ['./simple-dialog.component.scss']
})
export class SimpleDialogComponent implements OnInit {

  constructor(
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  openFirstPopup(): void {
    const data: IFirstPopupData = {
      title: "First Popup",
      message: "First Popup message Hello"
    }

    this.dialog
      .open(FirstPopupComponent, {
        data,
        width: '500px',
        panelClass: 'common-popup'
      })
     .afterClosed().subscribe(result => {
       console.log('FirstPopupComponent закрылся', result);
    })
  }

  openConfirmPopup(): void {
    const data: IConfirmPopupData = {
      message: "Вы уверены что хотите подтвердить свое действие?",
    }

    this.dialog
      .open(ConfirmPopupComponent, {
        data,
        width: '400px',
        panelClass: 'common-popup'
      })
      .afterClosed().subscribe(result => {
        console.log('ConfirmPopup закрылся', result);
    })
  }

  openSaveNamePopup(): void {
    const data: ISaveNamePopupData = {
      message: "Введите и сохраните имя"
    }

    this.dialog
       .open(SaveNamePopupComponent, {
         data,
         width: '700px',
         panelClass: 'common-popup'
       })
       .afterClosed().subscribe(result => {
         console.log(result)
    })
  }

}
