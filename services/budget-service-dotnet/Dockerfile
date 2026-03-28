# BUILD STAGE
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app

# correct path
COPY BudgetService/*.csproj ./
RUN dotnet restore

# copy full project
COPY BudgetService/. ./
RUN dotnet publish -c Release -o out

# RUNTIME STAGE
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app

COPY --from=build /app/out .

ENV ASPNETCORE_URLS=http://+:5000
EXPOSE 5000

ENTRYPOINT ["dotnet", "BudgetService.dll"]