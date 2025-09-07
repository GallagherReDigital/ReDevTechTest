
using ajgre_technical_interview.Core.Interfaces;
using ajgre_technical_interview.Infrastructure.Data;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddCors(opt =>
{
    opt.AddPolicy("CorsPolicy", policy =>
    {
    policy.AllowAnyHeader().AllowAnyMethod().WithOrigins("http://localhost:4409", "https://localhost:4403");
    });
});
        


// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddCors();

builder.Services.AddSingleton<ISanctionedEntityRepository, SanctionedEntityRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();


app.UseRouting();

app.UseCors("CorsPolicy");


app.MapControllerRoute(
    name: "default",
    pattern: "{controller}/{action=Index}/{id?}");

app.MapFallbackToFile("index.html");

app.Run();
