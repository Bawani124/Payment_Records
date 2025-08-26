using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PaymentsAPi.Models
{
    public class PaymentDetail
    {

        //1.adding columns since I want to create a table with these column names in db
        [Key]
        public int PaymentDetailId { get; set; }

        [Column(TypeName = "nvarchar(100)")]
        public string CardOwnerName { get; set; } = "";

        [Column(TypeName = "nvarchar(16)")]
        public string CardNumber { get; set; } = "";

        [Column(TypeName = "nvarchar(5)")]
        public string ExpirationDate { get; set; } = "";

        [Column(TypeName = "nvarchar(3)")]
        public string SecurityCode { get; set; } = "";
    }

    //2.db context class next-- it is  intermediate between model class and physical db
    //3.Add-Migration "First Migration" (create the migration file in code,
    //4.Update-Database ( update in physical DB)
}
