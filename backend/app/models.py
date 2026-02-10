from datetime import datetime
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship

from .database import Base


class BusinessUnit(Base):
    __tablename__ = "business_units"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, unique=True, index=True)
    code = Column(String, nullable=False, unique=True, index=True)

    sites = relationship("Site", back_populates="business_unit", cascade="all, delete-orphan")


class Site(Base):
    __tablename__ = "sites"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String, nullable=False, unique=True, index=True)
    business_unit_id = Column(Integer, ForeignKey("business_units.id"), nullable=False)

    business_unit = relationship("BusinessUnit", back_populates="sites")
    functional_locations = relationship(
        "FunctionalLocation",
        back_populates="site",
        cascade="all, delete-orphan",
    )


class FunctionalLocation(Base):
    __tablename__ = "functional_locations"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String, nullable=False, unique=True, index=True)
    description = Column(String, nullable=False)
    site_id = Column(Integer, ForeignKey("sites.id"), nullable=False)

    site = relationship("Site", back_populates="functional_locations")
    equipment_units = relationship(
        "EquipmentUnit",
        back_populates="functional_location",
        cascade="all, delete-orphan",
    )


class EquipmentUnit(Base):
    __tablename__ = "equipment_units"

    id = Column(Integer, primary_key=True, index=True)
    tag = Column(String, nullable=False, unique=True, index=True)
    name = Column(String, nullable=False)
    manufacturer = Column(String, nullable=True)
    model = Column(String, nullable=True)
    functional_location_id = Column(Integer, ForeignKey("functional_locations.id"), nullable=False)

    functional_location = relationship("FunctionalLocation", back_populates="equipment_units")
    maintainable_items = relationship(
        "MaintainableItem",
        back_populates="equipment_unit",
        cascade="all, delete-orphan",
    )


class MaintainableItem(Base):
    __tablename__ = "maintainable_items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String, nullable=False, index=True)
    equipment_unit_id = Column(Integer, ForeignKey("equipment_units.id"), nullable=False)

    equipment_unit = relationship("EquipmentUnit", back_populates="maintainable_items")
    failure_modes = relationship(
        "FailureMode",
        back_populates="maintainable_item",
        cascade="all, delete-orphan",
    )


class FailureMode(Base):
    __tablename__ = "failure_modes"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, nullable=False, index=True)
    description = Column(Text, nullable=False)
    effect = Column(Text, nullable=True)
    cause = Column(Text, nullable=True)
    maintainable_item_id = Column(Integer, ForeignKey("maintainable_items.id"), nullable=False)

    maintainable_item = relationship("MaintainableItem", back_populates="failure_modes")


class AssetEvent(Base):
    __tablename__ = "asset_events"

    id = Column(Integer, primary_key=True, index=True)
    equipment_unit_id = Column(Integer, ForeignKey("equipment_units.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    author = Column(String, nullable=False)
    source = Column(String, nullable=False)
    message = Column(Text, nullable=False)

    equipment_unit = relationship("EquipmentUnit")


