import { Component, OnInit } from '@angular/core';
import { PaymentDetailService } from 'src/app/shared/payment-detail.service';
import { NgForm } from '@angular/forms';
import { PaymentDetail } from 'src/app/shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-detail-form',
  templateUrl: './payment-detail-form.component.html',
  styles: [
  ]
})
export class PaymentDetailFormComponent implements OnInit {

  constructor(public service: PaymentDetailService, public toastr: ToastrService) { }

  ngOnInit(): void {
  }

  onSubmit(form: NgForm){
    this.service.formSubmitted= true;
    if(form.valid){
      if(this.service.formData.paymentDetailId==0){
        this.insertRecord(form);
      }else{
        this.updateRecord(form);
      }
      
    }
    
  }

  insertRecord(form: NgForm){

    this.service.postPaymentDetails().subscribe({
      next:res=>{
        console.log(res);
        this.service.list = res as PaymentDetail []
        this.service.resetForm(form)
        this.toastr.success('Inserted successfully','Success')

      },error:err =>{ console.log(err)}
      
      }
    )
    
  }

  updateRecord(form: NgForm){
     this.service.putPaymentDetails().subscribe({
      next:res=>{
        console.log(res);
        this.service.list = res as PaymentDetail []
        this.service.resetForm(form)
        this.toastr.info('Updated successfully','Success')

      },error:err =>{ console.log(err)}
      
      }
    )
  }

}
