import { Component, OnInit } from '@angular/core';
import { UserNameService } from 'src/app/services/user-name.service';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {
userName!:string
  constructor(private uuid:UserNameService) { }

  ngOnInit(): void {

    this.uuid.userNameSubObj.subscribe(data=>{
      this.userName = data
    })
  }

}
