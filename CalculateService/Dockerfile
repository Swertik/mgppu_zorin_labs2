FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 80

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["CalculateService/CalculateService.csproj", "CalculateService/"]
COPY ["SharedLibrary/SharedLibrary.csproj", "SharedLibrary/"]
RUN dotnet restore "CalculateService/CalculateService.csproj"
COPY . .
WORKDIR "/src/CalculateService"
RUN dotnet build "CalculateService.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "CalculateService.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "CalculateService.dll"]
