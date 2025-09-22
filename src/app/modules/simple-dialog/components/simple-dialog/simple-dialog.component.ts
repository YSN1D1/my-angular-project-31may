import { Component, OnInit } from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {FirstPopupComponent, IFirstPopupData} from "../popups/first-popup/first-popup.component";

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
      })
     .afterClosed().subscribe(result => {
       console.log('FirstPopupComponent закрылся', result);
    })
  }

}
