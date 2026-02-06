package com.examly.springapp.aop;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class LoggingAspect {

    private static final Logger logger =
            LoggerFactory.getLogger(LoggingAspect.class);

    @Before("execution(* com.examly.springapp.service.*.*(..))")
    public void logBefore(JoinPoint joinPoint) {
        logger.info("➡️ Entering method: {}", joinPoint.getSignature());
    }

    @AfterReturning(
        pointcut = "execution(* com.examly.springapp.service.*.*(..))",
        returning = "result"
    )
    public void logAfter(JoinPoint joinPoint, Object result) {
        logger.info("✅ Exiting method: {}", joinPoint.getSignature());
    }

    @AfterThrowing(
        pointcut = "execution(* com.examly.springapp.service.*.*(..))",
        throwing = "ex"
    )
    public void logException(JoinPoint joinPoint, Exception ex) {
        logger.error("❌ Exception in {} : {}",
                joinPoint.getSignature(), ex.getMessage());
    }
}
