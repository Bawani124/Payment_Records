import { Component, OnInit } from '@angular/core';
import { PaymentDetailService } from '../shared/payment-detail.service';
import { PaymentDetail } from '../shared/payment-detail.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-payment-details',
  templateUrl: './payment-details.component.html',
  styles: [
  ]
})
export class PaymentDetailsComponent implements OnInit {

  constructor(  public service : PaymentDetailService, public toastr: ToastrService) { }

  
  ngOnInit(): void {
    this.service.refreshList();
  }

  populateForm(selectedRecord : PaymentDetail){
    this.service.formData = Object.assign({},selectedRecord);
  }

  onDelete(paymentDetailId:number){
    if(confirm('Are you sure you want to delete this record')){
      this.service.deletePaymentDetails(paymentDetailId).subscribe({
      next:res=>{
        console.log(res);
        this.service.list = res as PaymentDetail []
        this.toastr.error('Deleted successfully')

      },error:err =>{ console.log(err)}
      
      }
    )
    }
     
  }

}
