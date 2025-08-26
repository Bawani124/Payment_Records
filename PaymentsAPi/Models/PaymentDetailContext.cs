using Microsoft.EntityFrameworkCore;

namespace PaymentsAPi.Models
{
    public class PaymentDetailContext : DbContext
    {
        //1.main difference-- inherit DbContext class from entity framework
        //2.need to install nugget packages from entity framework core
        //3.install -- EntityFrameworkCore.SqlServer, EntityFrameworkCore.Tools
        //4. add a constructor
        public PaymentDetailContext(DbContextOptions options) : base(options)
        {

        }

        public DbSet<PaymentDetail> PaymentDetails { get; set; }
    }
}
