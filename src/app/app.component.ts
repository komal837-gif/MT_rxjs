import { Component, inject, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { interval, Observable, Subscription } from 'rxjs';
import { OfService } from './services/of.service';
import { UserNameService } from './services/user-name.service';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})


export class AppComponent implements OnInit , OnDestroy{
  title = 'MT_rxjs';
  intervalSub!:Subscription
  EvenNum:Array<number> = []
  OddNum:Array<number> = []
  Names:Array<string> = []
  @ViewChild ('userNameForm') userNameForm!:NgForm

  private ofService = inject(OfService)
  private userNameService = inject(UserNameService)

  ngOnInit(): void {
    this.intervalSub = interval(1000).subscribe(num=>{
      console.log(num)
    })

    // Custom Interval
    const ourInterval$ = new Observable(observer=>{
      let count = 0;
      setInterval(()=>{
        count++
        observer.next(count)

        if(count === 5){
          observer.complete()
        }

        if(count === 30){
          observer.error('count reached 30')
          
        }
      },1000)
    }).subscribe({
      next:(data=>{
        console.log(data)
      }),
      error:(err=>{
        console.log(err)
      }),
      complete:(()=>{
        console.log('stream completed')
      })
    })

    this.ofService.EvenNum$.subscribe(num=>{
      this.EvenNum.push(num)
    })

    this.ofService.OddNum$ .subscribe(num=>{
      this.OddNum.push(num)
    })

    this.ofService.string$.subscribe(name=>{
      this.Names.push(name)
    })
    
  }

  ngOnDestroy(): void {
    this.intervalSub.unsubscribe()
  }

  onSubmit(){
    if(this.userNameForm.valid){
      let val = this.userNameForm.value
      console.log(val)
      this.userNameService.getName(val.userName)
    }
    
  }

   
}
