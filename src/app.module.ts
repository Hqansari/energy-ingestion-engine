import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import databaseConfig from "./config/database.config";
import appConfig from "./config/app.config";
import { IngestionModule } from "./ingestion/ingestion.module";
import { AnalyticsModule } from "./analytics/analytics.module";
import * as entities from "./database/entities";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, appConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: "postgres",
        host: configService.get("database.host"),
        port: configService.get("database.port"),
        username: configService.get("database.username"),
        password: configService.get("database.password"),
        database: configService.get("database.database"),
        entities: Object.values(entities),
        synchronize: true, // Set to false in production
        logging: configService.get("app.enableQueryLogging"),
        extra: {
          max: configService.get("database.poolSize"),
        },
      }),
      inject: [ConfigService],
    }),
    IngestionModule,
    AnalyticsModule,
  ],
})
export class AppModule {}
