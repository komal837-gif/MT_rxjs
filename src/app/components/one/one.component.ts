import { Component, OnInit } from '@angular/core';
import { UserNameService } from 'src/app/services/user-name.service';

@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {
  userName!:string;
  constructor(private uuid:UserNameService) { }

  ngOnInit(): void {

    this.uuid.userNameSubObj.subscribe(data=>{
      this.userName = data
    })
  }

}
