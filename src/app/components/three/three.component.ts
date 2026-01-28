import { Component, OnInit } from '@angular/core';
import { UserNameService } from 'src/app/services/user-name.service';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {
userName!:string;
  constructor(private uuid:UserNameService) { }

  ngOnInit(): void {
    this.uuid.userNameSubObj.subscribe(data=>{
      this.userName = data
    })
  }

}
