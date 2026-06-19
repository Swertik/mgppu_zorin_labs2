FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["FinanceService/FinanceService.csproj", "FinanceService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "FinanceService/FinanceService.csproj"
COPY . .
WORKDIR "/src/FinanceService"
RUN dotnet build "FinanceService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "FinanceService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "FinanceService.dll"]
